import React, { useState, useCallback, useEffect, useRef } from 'react';
import { AbsoluteFill } from 'remotion';
import { loadFont as loadGoogleFont } from '@remotion/google-fonts/Inter';
import { AssetUploader } from './components/AssetUploader';
import { AssetPreview, Asset } from './components/AssetPreview';

// Load Inter from Google Fonts
const { fontFamily: interFamily } = loadGoogleFont('normal', {
    weights: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
});

type AssetCategory = 'all' | 'image' | 'video' | 'audio' | 'font' | 'unknown';

const CATEGORIES: { key: AssetCategory; label: string }[] = [
    { key: 'all', label: 'All Assets' },
    { key: 'image', label: 'Images' },
    { key: 'video', label: 'Videos' },
    { key: 'audio', label: 'Audio' },
    { key: 'font', label: 'Fonts' },
    { key: 'unknown', label: 'Other' },
];

const getAssetType = (file: File): Asset['type'] => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    const lowerName = file.name.toLowerCase();
    if (
        lowerName.endsWith('.ttf') ||
        lowerName.endsWith('.otf') ||
        lowerName.endsWith('.woff') ||
        lowerName.endsWith('.woff2')
    ) {
        return 'font';
    }
    return 'unknown';
};

export const AssetInterface: React.FC = () => {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [selectedAssets, setSelectedAssets] = useState<Set<string>>(new Set());
    const [activeCategory, setActiveCategory] = useState<AssetCategory>('all');

    const handleFilesSelected = useCallback((files: File[]) => {
        const newAssets: Asset[] = files.map((file) => ({
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            name: file.name,
            type: getAssetType(file),
            url: URL.createObjectURL(file),
            size: file.size,
        }));
        setAssets((prev) => [...prev, ...newAssets]);
    }, []);

    const handleSelectAsset = useCallback((asset: Asset) => {
        setSelectedAssets((prev) => {
            const next = new Set(prev);
            if (next.has(asset.id)) {
                next.delete(asset.id);
            } else {
                next.add(asset.id);
            }
            return next;
        });
    }, []);

    const handleDeleteAsset = useCallback((asset: Asset) => {
        URL.revokeObjectURL(asset.url);
        setAssets((prev) => prev.filter((a) => a.id !== asset.id));
        setSelectedAssets((prev) => {
            const next = new Set(prev);
            next.delete(asset.id);
            return next;
        });
    }, []);

    const assetsRef = useRef<Asset[]>([]);
    assetsRef.current = assets;
    useEffect(() => {
        return () => {
            assetsRef.current.forEach((asset) => URL.revokeObjectURL(asset.url));
        };
    }, []);

    const filteredAssets =
        activeCategory === 'all'
            ? assets
            : assets.filter((a) => a.type === activeCategory);

    return (
        <AbsoluteFill
            style={{
                backgroundColor: '#F5F5F7',
                fontFamily: `${interFamily}, -apple-system, BlinkMacSystemFont, sans-serif`,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Header */}
            <div
                style={{
                    padding: '32px 48px 24px',
                    borderBottom: '1px solid #E5E5E5',
                    backgroundColor: 'rgba(255, 255, 255, 0.72)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                <h1
                    style={{
                        fontSize: 34,
                        fontWeight: 700,
                        color: '#1D1D1F',
                        margin: 0,
                        letterSpacing: -0.5,
                    }}
                >
                    Video Assets
                </h1>
                <p
                    style={{
                        fontSize: 15,
                        fontWeight: 400,
                        color: '#86868B',
                        margin: '8px 0 0 0',
                    }}
                >
                    Manage images, videos, fonts, and audio for your Remotion compositions
                </p>
            </div>

            {/* Category Tabs */}
            <div
                style={{
                    display: 'flex',
                    gap: 8,
                    padding: '16px 48px',
                    backgroundColor: 'rgba(255, 255, 255, 0.72)',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid #E5E5E5',
                }}
            >
                {CATEGORIES.map((cat) => {
                    const count =
                        cat.key === 'all'
                            ? assets.length
                            : assets.filter((a) => a.type === cat.key).length;
                    const isActive = activeCategory === cat.key;

                    return (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: 20,
                                border: 'none',
                                backgroundColor: isActive ? '#1D1D1F' : 'transparent',
                                color: isActive ? '#FFFFFF' : '#1D1D1F',
                                fontFamily: 'inherit',
                                fontSize: 14,
                                fontWeight: 500,
                                cursor: 'pointer',
                                transition: 'all 200ms ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                            }}
                        >
                            {cat.label}
                            {count > 0 && (
                                <span
                                    style={{
                                        padding: '2px 8px',
                                        borderRadius: 10,
                                        backgroundColor: isActive
                                            ? 'rgba(255, 255, 255, 0.2)'
                                            : '#E5E5E5',
                                        fontSize: 12,
                                        fontWeight: 600,
                                    }}
                                >
                                    {count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Main Content */}
            <div
                style={{
                    flex: 1,
                    overflow: 'auto',
                    padding: 48,
                }}
            >
                {/* Upload Area */}
                <div style={{ marginBottom: 32 }}>
                    <AssetUploader onFilesSelected={handleFilesSelected} />
                </div>

                {/* Assets Grid */}
                {filteredAssets.length > 0 ? (
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: 20,
                        }}
                    >
                        {filteredAssets.map((asset) => (
                            <AssetPreview
                                key={asset.id}
                                asset={asset}
                                isSelected={selectedAssets.has(asset.id)}
                                onSelect={handleSelectAsset}
                                onDelete={handleDeleteAsset}
                            />
                        ))}
                    </div>
                ) : (
                    <div
                        style={{
                            textAlign: 'center',
                            padding: '64px 0',
                            color: '#86868B',
                        }}
                    >
                        <svg
                            width="64"
                            height="64"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            style={{ opacity: 0.4, marginBottom: 16 }}
                        >
                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                        </svg>
                        <p style={{ fontSize: 17, fontWeight: 500, margin: 0 }}>
                            No assets yet
                        </p>
                        <p style={{ fontSize: 14, margin: '8px 0 0 0' }}>
                            Drop files above or browse to upload
                        </p>
                    </div>
                )}
            </div>

            {/* Footer Status Bar */}
            {selectedAssets.size > 0 && (
                <div
                    style={{
                        padding: '12px 48px',
                        backgroundColor: '#1D1D1F',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <span style={{ fontSize: 14, fontWeight: 500 }}>
                        {selectedAssets.size} asset{selectedAssets.size > 1 ? 's' : ''} selected
                    </span>
                    <button
                        onClick={() => setSelectedAssets(new Set())}
                        style={{
                            padding: '8px 16px',
                            borderRadius: 8,
                            border: 'none',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: '#FFFFFF',
                            fontFamily: 'inherit',
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: 'pointer',
                            transition: 'background-color 200ms ease',
                        }}
                    >
                        Clear Selection
                    </button>
                </div>
            )}
        </AbsoluteFill>
    );
};
