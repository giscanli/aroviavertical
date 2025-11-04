import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import { searchPlaces, getPlaceDetails, extractSectorFromTypes, extractCityFromAddress } from '@/lib/google-maps';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { query, location } = await request.json();

    if (!query) {
      return NextResponse.json({ error: 'Query parametresi gerekli' }, { status: 400 });
    }

    const places = await searchPlaces({ query, location });

    if (places.length === 0) {
      return NextResponse.json({
        message: 'Sonuç bulunamadı',
        companies: [],
      });
    }

    const importedCompanies = [];
    const skippedCompanies = [];

    for (const place of places) {
      try {
        // Place details çek (eğer place_id varsa)
        const details = place.place_id ? await getPlaceDetails(place.place_id) : place;

        if (!details) continue;

        const sector = extractSectorFromTypes(details.types || []);
        const address = details.formatted_address || '';
        const extractedCity = extractCityFromAddress(address);
        const city = location || extractedCity || 'Bilinmiyor';

        const companyData = {
          name: details.name,
          phone: details.formatted_phone_number,
          website: details.website,
          address: address,
          city: city,
          sector: sector,
          rating: details.rating,
          latitude: details.geometry?.location?.lat,
          longitude: details.geometry?.location?.lng,
          status: 'new' as const,
        };

        // Aynı isimli ve şehirli firma var mı kontrol et
        const existingCompany = await Company.findOne({
          name: companyData.name,
          city: companyData.city,
        });

        if (!existingCompany) {
          const company = await Company.create(companyData);
          importedCompanies.push(company);
        } else {
          skippedCompanies.push(companyData.name);
        }
      } catch (error: any) {
        console.error(`Firma işleme hatası (${place.name}):`, error.message);
        continue;
      }
    }

    let message = `${importedCompanies.length} firma içe aktarıldı`;
    if (skippedCompanies.length > 0) {
      message += `, ${skippedCompanies.length} firma zaten mevcut olduğu için atlandı`;
    }

    return NextResponse.json({
      message: message,
      companies: importedCompanies,
      totalFound: places.length,
      imported: importedCompanies.length,
      skipped: skippedCompanies.length,
    });
  } catch (error: any) {
    console.error('Import error:', error);
    return NextResponse.json({ error: error.message || 'Firma çekme sırasında bir hata oluştu' }, { status: 500 });
  }
}

