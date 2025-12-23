import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Info, Monitor, Database, Shield, HelpCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

function SettingsPage() {
    const appVersion = '1.0.0';

    const settingsGroups = [
        {
            title: 'Uygulama',
            icon: Monitor,
            items: [
                {
                    label: 'Tema',
                    description: 'Koyu tema (sabit)',
                    type: 'info'
                },
                {
                    label: 'Dil',
                    description: 'Türkçe',
                    type: 'info'
                }
            ]
        },
        {
            title: 'Veri',
            icon: Database,
            items: [
                {
                    label: 'Veritabanı',
                    description: 'SQLite (yerel depolama)',
                    type: 'info'
                },
                {
                    label: 'Önbellek',
                    description: 'Otomatik yönetim',
                    type: 'info'
                }
            ]
        },
        {
            title: 'Güvenlik',
            icon: Shield,
            items: [
                {
                    label: 'Oturum',
                    description: '7 gün geçerli',
                    type: 'info'
                },
                {
                    label: 'Şifreleme',
                    description: 'Bcrypt ile korumalı',
                    type: 'info'
                }
            ]
        }
    ];

    return (
        <PageWrapper
            title="Ayarlar"
            subtitle="Uygulama tercihlerini yönetin"
        >
            <div className="max-w-2xl space-y-6">
                {settingsGroups.map((group, groupIndex) => (
                    <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: groupIndex * 0.1 }}
                        className="glass rounded-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-3 px-6 py-4 border-b border-primary-700/50">
                            <group.icon className="w-5 h-5 text-accent-400" />
                            <h3 className="font-semibold text-primary-100">{group.title}</h3>
                        </div>

                        <div className="divide-y divide-primary-700/30">
                            {group.items.map((item, itemIndex) => (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between px-6 py-4"
                                >
                                    <div>
                                        <p className="font-medium text-primary-200">{item.label}</p>
                                        <p className="text-sm text-primary-400">{item.description}</p>
                                    </div>
                                    {item.type === 'info' && (
                                        <span className="badge badge-accent">Aktif</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass rounded-2xl overflow-hidden"
                >
                    <div className="flex items-center gap-3 px-6 py-4 border-b border-primary-700/50">
                        <Info className="w-5 h-5 text-accent-400" />
                        <h3 className="font-semibold text-primary-100">Hakkında</h3>
                    </div>

                    <div className="p-6 text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg">
                            <span className="text-2xl font-bold text-white">M</span>
                        </div>
                        <h2 className="text-xl font-bold gradient-text mb-1">Mekan Bul Desktop</h2>
                        <p className="text-primary-400 mb-4">Sürüm {appVersion}</p>
                        <p className="text-sm text-primary-500 max-w-md mx-auto">
                            Yaşınıza ve tercihlerinize göre en uygun restoranları ve eğlence mekanlarını keşfedin.
                            Electron.js + React + SQLite ile geliştirilmiştir.
                        </p>
                    </div>

                    <div className="px-6 py-4 border-t border-primary-700/50 text-center">
                        <p className="text-xs text-primary-500">
                            © 2024 Mekan Bul. Tüm hakları saklıdır.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass rounded-2xl p-6"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <HelpCircle className="w-5 h-5 text-accent-400" />
                        <h3 className="font-semibold text-primary-100">Yardım</h3>
                    </div>

                    <div className="space-y-4 text-sm text-primary-400">
                        <div>
                            <h4 className="font-medium text-primary-300 mb-1">Nasıl kullanılır?</h4>
                            <p>1. Yaşınızı ve tercih ettiğiniz kategoriyi seçin</p>
                            <p>2. Size özel mekan önerilerini inceleyin</p>
                            <p>3. Beğendiğiniz mekanları favorilere ekleyin</p>
                            <p>4. Mekanları puanlayın ve yorum yapın</p>
                        </div>

                        <div>
                            <h4 className="font-medium text-primary-300 mb-1">Sorun mu yaşıyorsunuz?</h4>
                            <p>Uygulamayı yeniden başlatmayı deneyin veya veritabanını sıfırlayın.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </PageWrapper>
    );
}

export default SettingsPage;
