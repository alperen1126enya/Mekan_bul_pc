const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');
const { app } = require('electron');

let db = null;
let SQL = null;


function getDatabasePath() {
    const isDev = process.env.NODE_ENV === 'development';

    if (isDev) {
        return path.join(__dirname, 'mekanbul.db');
    }

    const userDataPath = app.getPath('userData');
    return path.join(userDataPath, 'mekanbul.db');
}

function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(getDatabasePath(), buffer);
    }
}

async function initDatabase() {
    try {
        const dbPath = getDatabasePath();
        console.log('Database path:', dbPath);

        const dbDir = path.dirname(dbPath);
        if (!fs.existsSync(dbDir)) {
            fs.mkdirSync(dbDir, { recursive: true });
        }

        SQL = await initSqlJs();

        if (fs.existsSync(dbPath)) {
            const fileBuffer = fs.readFileSync(dbPath);
            db = new SQL.Database(fileBuffer);
        } else {
            db = new SQL.Database();
        }

        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        db.run(schema);

        console.log('Database initialized successfully');

        const mekanCount = db.exec('SELECT COUNT(*) as count FROM mekanlar');
        if (mekanCount.length === 0 || mekanCount[0].values[0][0] === 0) {
            console.log('Database is empty, seeding with sample data...');
            seedDatabase();
        }

        saveDatabase();

        return db;
    } catch (error) {
        console.error('Failed to initialize database:', error);
        throw error;
    }
}

function getDatabase() {
    if (!db) {
        throw new Error('Database not initialized. Call initDatabase() first.');
    }
    return db;
}

function closeDatabase() {
    if (db) {
        saveDatabase();
        db.close();
        db = null;
        console.log('Database connection closed');
    }
}

function seedDatabase() {
    const mekanlar = [
        {
            name: 'Lezzet Durağı',
            category: 'restoran',
            age_min: 0,
            age_max: 100,
            rating: 4.7,
            address: 'Kadıköy, Moda Caddesi No:45, İstanbul',
            maps_url: 'https://maps.google.com/?q=Kadıköy+Moda+Caddesi+Istanbul',
            description: 'Geleneksel Türk mutfağının en lezzetli örneklerini sunan, tarihi bir konakta hizmet veren butik restoran.',
            image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
            phone: '+90 216 345 67 89',
            opening_hours: '11:00 - 23:00',
            price_range: '₺₺₺'
        },
        {
            name: 'Deniz Manzara Restaurant',
            category: 'restoran',
            age_min: 0,
            age_max: 100,
            rating: 4.5,
            address: 'Bebek Sahili, Beşiktaş, İstanbul',
            maps_url: 'https://maps.google.com/?q=Bebek+Sahili+Istanbul',
            description: 'Boğaz manzaralı, taze deniz ürünleri ve mezelerle ünlü şık restoran.',
            image_url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800',
            phone: '+90 212 234 56 78',
            opening_hours: '12:00 - 00:00',
            price_range: '₺₺₺₺'
        },
        {
            name: 'Anadolu Sofrası',
            category: 'restoran',
            age_min: 0,
            age_max: 100,
            rating: 4.3,
            address: 'Çankaya, Tunalı Hilmi Caddesi No:78, Ankara',
            maps_url: 'https://maps.google.com/?q=Tunali+Hilmi+Caddesi+Ankara',
            description: 'Anadolu\'nun dört bir yanından gelen tatları modern bir yorumla sunan restoran.',
            image_url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800',
            phone: '+90 312 456 78 90',
            opening_hours: '10:00 - 22:00',
            price_range: '₺₺'
        },
        {
            name: 'Kahve Dünyası Premium',
            category: 'kafe',
            age_min: 14,
            age_max: 100,
            rating: 4.6,
            address: 'Nişantaşı, Abdi İpekçi Caddesi No:12, İstanbul',
            maps_url: 'https://maps.google.com/?q=Nisantasi+Abdi+Ipekci+Istanbul',
            description: 'Premium kahve çeşitleri ve ev yapımı tatlılarıyla tanınan modern kafe.',
            image_url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
            phone: '+90 212 345 67 89',
            opening_hours: '08:00 - 23:00',
            price_range: '₺₺'
        },
        {
            name: 'Vintage Coffee House',
            category: 'kafe',
            age_min: 16,
            age_max: 100,
            rating: 4.4,
            address: 'Alsancak, Kıbrıs Şehitleri Caddesi No:34, İzmir',
            maps_url: 'https://maps.google.com/?q=Alsancak+Izmir',
            description: 'Retro dekorasyonu ve özel kahve karışımlarıyla dikkat çeken butik kafe.',
            image_url: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800',
            phone: '+90 232 456 78 90',
            opening_hours: '09:00 - 22:00',
            price_range: '₺₺'
        },
        {
            name: 'Kitap & Kahve',
            category: 'kafe',
            age_min: 12,
            age_max: 100,
            rating: 4.8,
            address: 'Kadıköy, Bahariye Caddesi No:56, İstanbul',
            maps_url: 'https://maps.google.com/?q=Kadikoy+Bahariye+Istanbul',
            description: 'Binlerce kitap arasında kahvenizi yudumlayabileceğiniz huzurlu bir mekan.',
            image_url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800',
            phone: '+90 216 567 89 01',
            opening_hours: '10:00 - 22:00',
            price_range: '₺'
        },
        {
            name: 'Burger Lab',
            category: 'fast-food',
            age_min: 0,
            age_max: 100,
            rating: 4.4,
            address: 'Beşiktaş, Barbaros Bulvarı No:89, İstanbul',
            maps_url: 'https://maps.google.com/?q=Besiktas+Barbaros+Bulvari+Istanbul',
            description: 'El yapımı gurme burgerler ve özel soslarla tanınan modern fast food restoranı.',
            image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
            phone: '+90 212 678 90 12',
            opening_hours: '11:00 - 02:00',
            price_range: '₺₺'
        },
        {
            name: 'Pizza Express',
            category: 'fast-food',
            age_min: 0,
            age_max: 100,
            rating: 4.2,
            address: 'Etiler, Nispetiye Caddesi No:23, İstanbul',
            maps_url: 'https://maps.google.com/?q=Etiler+Nispetiye+Istanbul',
            description: 'İtalyan usulü taş fırın pizzaları ve hızlı servis.',
            image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
            phone: '+90 212 789 01 23',
            opening_hours: '10:00 - 00:00',
            price_range: '₺₺'
        },
        {
            name: 'Club Inferno',
            category: 'eglence',
            age_min: 18,
            age_max: 45,
            rating: 4.3,
            address: 'Taksim, İstiklal Caddesi No:156, İstanbul',
            maps_url: 'https://maps.google.com/?q=Taksim+Istiklal+Istanbul',
            description: 'Şehrin en popüler gece kulübü, dünyaca ünlü DJ\'ler ve enfes ses sistemi.',
            image_url: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800',
            phone: '+90 212 890 12 34',
            opening_hours: '22:00 - 05:00',
            price_range: '₺₺₺₺'
        },
        {
            name: 'Fun Zone Bowling',
            category: 'eglence',
            age_min: 8,
            age_max: 100,
            rating: 4.5,
            address: 'Ümraniye, Meydan AVM, İstanbul',
            maps_url: 'https://maps.google.com/?q=Umraniye+Meydan+AVM+Istanbul',
            description: 'Ailece eğlenebileceğiniz bowling, bilardo ve arcade oyunlar.',
            image_url: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?w=800',
            phone: '+90 216 901 23 45',
            opening_hours: '10:00 - 00:00',
            price_range: '₺₺'
        },
        {
            name: 'Escape Room İstanbul',
            category: 'eglence',
            age_min: 14,
            age_max: 65,
            rating: 4.7,
            address: 'Şişli, Mecidiyeköy, İstanbul',
            maps_url: 'https://maps.google.com/?q=Sisli+Mecidiyekoy+Istanbul',
            description: '10 farklı tema odasıyla gerçek kaçış deneyimi.',
            image_url: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=800',
            phone: '+90 212 012 34 56',
            opening_hours: '12:00 - 23:00',
            price_range: '₺₺₺'
        },
        {
            name: 'Sky Lounge Bar',
            category: 'bar',
            age_min: 21,
            age_max: 60,
            rating: 4.6,
            address: 'Levent, Kanyon AVM Teras, İstanbul',
            maps_url: 'https://maps.google.com/?q=Levent+Kanyon+Istanbul',
            description: 'Şehir manzaralı rooftop bar, signature kokteyller ve canlı müzik.',
            image_url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800',
            phone: '+90 212 123 45 67',
            opening_hours: '17:00 - 02:00',
            price_range: '₺₺₺₺'
        },
        {
            name: 'Irish Pub',
            category: 'bar',
            age_min: 18,
            age_max: 100,
            rating: 4.2,
            address: 'Kadıköy, Barlar Sokağı No:8, İstanbul',
            maps_url: 'https://maps.google.com/?q=Kadikoy+Barlar+Sokagi+Istanbul',
            description: 'Otantik İrlanda pub atmosferi, canlı müzik ve geniş bira seçenekleri.',
            image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
            phone: '+90 216 234 56 78',
            opening_hours: '16:00 - 03:00',
            price_range: '₺₺'
        },
        {
            name: 'Karaköy Güllüoğlu',
            category: 'tatlici',
            age_min: 0,
            age_max: 100,
            rating: 4.9,
            address: 'Karaköy, Rıhtım Caddesi No:3, İstanbul',
            maps_url: 'https://maps.google.com/?q=Karakoy+Rihtim+Istanbul',
            description: 'Türkiye\'nin en ünlü baklava ustalarından, 1820\'den beri hizmet veriyor.',
            image_url: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800',
            phone: '+90 212 345 67 89',
            opening_hours: '07:00 - 23:00',
            price_range: '₺₺'
        },
        {
            name: 'Cheesecake Factory',
            category: 'tatlici',
            age_min: 0,
            age_max: 100,
            rating: 4.5,
            address: 'Zorlu Center, Beşiktaş, İstanbul',
            maps_url: 'https://maps.google.com/?q=Zorlu+Center+Istanbul',
            description: '30\'dan fazla cheesecake çeşidi ve Amerikan tatlıları.',
            image_url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800',
            phone: '+90 212 456 78 90',
            opening_hours: '10:00 - 22:00',
            price_range: '₺₺₺'
        }
    ];

    const insertStmt = `
    INSERT INTO mekanlar (name, category, age_min, age_max, rating, address, maps_url, description, image_url, phone, opening_hours, price_range)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

    mekanlar.forEach(mekan => {
        db.run(insertStmt, [
            mekan.name,
            mekan.category,
            mekan.age_min,
            mekan.age_max,
            mekan.rating,
            mekan.address,
            mekan.maps_url,
            mekan.description,
            mekan.image_url,
            mekan.phone,
            mekan.opening_hours,
            mekan.price_range
        ]);
    });

    saveDatabase();
    console.log(`Seeded ${mekanlar.length} mekanlar`);
}

module.exports = {
    initDatabase,
    getDatabase,
    closeDatabase,
    getDatabasePath,
    saveDatabase
};
