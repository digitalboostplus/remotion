import React, { useState, useMemo } from 'react';

export interface Asset {
    id: string;
    name: string;
    type: 'image' | 'video' | 'audio' | 'font' | 'unknown';
    url: string;
    size?: number;
}

interface AssetPreviewProps {
    asset: Asset;
    isSelected?: boolean;
    onSelect?: (asset: Asset) => void;
    onDelete?: (asset: Asset) => void;
}

const getTypeColor = (type: Asset['type']) => {
    switch (type) {
        case 'image':
            return '#34C759';
        case 'video':
            return '#AF52DE';
        case 'audio':
            return '#FF9500';
        case 'font':
            return '#5856D6';
        case 'unknown':
        default:
            return '#86868B';
    }
};

const getTypeIcon = (type: Asset['type']) => {
    switch (type) {
        case 'image':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21,15 16,10 5,21" />
                </svg>
            );
        case 'video':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="23,7 16,12 23,17 23,7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
            );
        case 'audio':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                </svg>
            );
        case 'font':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="4,7 4,4 20,4 20,7" />
                    <line x1="9" y1="20" x2="15" y2="20" />
                    <line x1="12" y1="4" x2="12" y2="20" />
                </svg>
            );
        case 'unknown':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14,2 14,8 20,8" />
                </svg>
            );
        default:
            return null;
    }
};

export const AssetPreview: React.FC<AssetPreviewProps> = ({
    asset,
    isSelected = false,
    onSelect,
    onDelete,
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const formattedSize = useMemo(() => {
        if (asset.size == null) return '';
        if (asset.size < 1024) return `${asset.size} B`;
        if (asset.size < 1024 * 1024) return `${(asset.size / 1024).toFixed(1)} KB`;
        return `${(asset.size / (1024 * 1024)).toFixed(1)} MB`;
    }, [asset.size]);

    return (
        <div
            onClick={() => onSelect?.(asset)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                position: 'relative',
                borderRadius: 12,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: `2px solid ${isSelected ? '#0071E3' : isHovered ? '#D1D1D6' : 'transparent'}`,
                boxShadow: isHovered
                    ? '0 4px 12px rgba(0, 0, 0, 0.08)'
                    : '0 1px 3px rgba(0, 0, 0, 0.04)',
                transition: 'all 200ms ease',
                cursor: 'pointer',
            }}
        >
            {/* Thumbnail Area */}
            <div
                style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    backgroundColor: '#F5F5F7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                }}
            >
                {asset.type === 'image' && (
                    <img
                        src={asset.url}
                        alt={asset.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                )}
                {asset.type === 'video' && (
                    <video
                        src={asset.url}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                )}
                {(asset.type === 'audio' || asset.type === 'font' || asset.type === 'unknown') && (
                    <div style={{ color: getTypeColor(asset.type), opacity: 0.6 }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            {asset.type === 'audio' ? (
                                <path d="M9 18V5l12-2v13M6 18a3 3 0 1 0 0-1M18 16a3 3 0 1 0 0-1" />
                            ) : asset.type === 'unknown' ? (
                                <>
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14,2 14,8 20,8" />
                                </>
                            ) : (
                                <>
                                    <polyline points="4,7 4,4 20,4 20,7" />
                                    <line x1="9" y1="20" x2="15" y2="20" />
                                    <line x1="12" y1="4" x2="12" y2="20" />
                                </>
                            )}
                        </svg>
                    </div>
                )}
            </div>

            {/* Info Area */}
            <div style={{ padding: 12 }}>
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                    }}
                >
                    {/* Type Badge */}
                    <span
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            padding: '2px 8px',
                            borderRadius: 6,
                            backgroundColor: `${getTypeColor(asset.type)}15`,
                            color: getTypeColor(asset.type),
                            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
                            fontSize: 11,
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: 0.5,
                        }}
                    >
                        {getTypeIcon(asset.type)}
                        {asset.type}
                    </span>
                </div>

                <p
                    style={{
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
                        fontSize: 13,
                        fontWeight: 500,
                        color: '#1D1D1F',
                        margin: 0,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {asset.name}
                </p>

                {formattedSize && (
                    <p
                        style={{
                            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
                            fontSize: 11,
                            fontWeight: 400,
                            color: '#86868B',
                            margin: '4px 0 0 0',
                        }}
                    >
                        {formattedSize}
                    </p>
                )}
            </div>

            {/* Delete Button (visible on hover) */}
            {onDelete && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(asset);
                    }}
                    style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        border: 'none',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        opacity: isHovered ? 1 : 0,
                        transition: 'opacity 200ms ease',
                        backdropFilter: 'blur(8px)',
                    }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            )}

            {/* Selection Indicator */}
            {isSelected && (
                <div
                    style={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: '#0071E3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12" />
                    </svg>
                </div>
            )}
        </div>
    );
};
