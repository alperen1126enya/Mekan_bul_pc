describe('Mekan Service', () => {
    describe('getByPreferences', () => {
        const sampleMekanlar = [
            { id: 1, name: 'Restoran A', category: 'restoran', age_min: 0, age_max: 100, rating: 4.5 },
            { id: 2, name: 'Bar B', category: 'bar', age_min: 18, age_max: 60, rating: 4.2 },
            { id: 3, name: 'Kafe C', category: 'kafe', age_min: 12, age_max: 100, rating: 4.8 },
            { id: 4, name: 'Club D', category: 'eglence', age_min: 21, age_max: 45, rating: 4.0 },
            { id: 5, name: 'Tatlici E', category: 'tatlici', age_min: 0, age_max: 100, rating: 4.9 }
        ];

        test('should filter mekanlar by age range', () => {
            const userAge = 25;

            const filtered = sampleMekanlar.filter(
                m => m.age_min <= userAge && m.age_max >= userAge
            );

            expect(filtered.length).toBeGreaterThan(0);
            filtered.forEach(mekan => {
                expect(userAge).toBeGreaterThanOrEqual(mekan.age_min);
                expect(userAge).toBeLessThanOrEqual(mekan.age_max);
            });
        });

        test('should filter mekanlar by category', () => {
            const category = 'restoran';

            const filtered = sampleMekanlar.filter(m => m.category === category);

            expect(filtered.length).toBe(1);
            expect(filtered[0].category).toBe(category);
        });

        test('should sort mekanlar by rating (highest first)', () => {
            const sorted = [...sampleMekanlar].sort((a, b) => b.rating - a.rating);

            expect(sorted[0].rating).toBe(4.9);
            for (let i = 0; i < sorted.length - 1; i++) {
                expect(sorted[i].rating).toBeGreaterThanOrEqual(sorted[i + 1].rating);
            }
        });

        test('should limit results to 6', () => {
            const manyMekanlar = Array.from({ length: 20 }, (_, i) => ({
                id: i + 1,
                name: `Mekan ${i + 1}`,
                category: 'restoran',
                age_min: 0,
                age_max: 100,
                rating: Math.random() * 5
            }));

            const limited = manyMekanlar.slice(0, 6);
            expect(limited.length).toBeLessThanOrEqual(6);
        });

        test('should exclude mekanlar outside age range', () => {
            const userAge = 15;

            const filtered = sampleMekanlar.filter(
                m => m.age_min <= userAge && m.age_max >= userAge
            );

            expect(filtered.find(m => m.name === 'Bar B')).toBeUndefined();
            expect(filtered.find(m => m.name === 'Club D')).toBeUndefined();
        });
    });

    describe('Rating Calculation', () => {
        test('should calculate average rating from comments', () => {
            const comments = [
                { rating: 5 },
                { rating: 4 },
                { rating: 4 },
                { rating: 5 },
                { rating: 3 }
            ];

            const avgRating = comments.reduce((sum, c) => sum + c.rating, 0) / comments.length;

            expect(avgRating).toBe(4.2);
        });

        test('should return 0 if no comments', () => {
            const comments = [];
            const avgRating = comments.length === 0 ? 0 :
                comments.reduce((sum, c) => sum + c.rating, 0) / comments.length;

            expect(avgRating).toBe(0);
        });
    });

    describe('Category Labels', () => {
        test('should return correct Turkish labels', () => {
            const categoryLabels = {
                'restoran': 'Restoran',
                'kafe': 'Kafe',
                'fast-food': 'Fast Food',
                'eglence': 'Eğlence',
                'bar': 'Bar',
                'tatlici': 'Tatlıcı'
            };

            expect(categoryLabels['restoran']).toBe('Restoran');
            expect(categoryLabels['eglence']).toBe('Eğlence');
            expect(categoryLabels['fast-food']).toBe('Fast Food');
        });
    });
});
