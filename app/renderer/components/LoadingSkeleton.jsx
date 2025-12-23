import React from 'react';

function LoadingSkeleton({ type = 'card', count = 1 }) {
    const renderCardSkeleton = () => (
        <div className="glass rounded-2xl overflow-hidden animate-pulse">
            <div className="h-40 bg-primary-700/50" />
            <div className="p-4 space-y-3">
                <div className="h-5 bg-primary-700/50 rounded w-3/4" />
                <div className="h-4 bg-primary-700/50 rounded w-full" />
                <div className="h-4 bg-primary-700/50 rounded w-1/2" />
                <div className="flex justify-between">
                    <div className="h-3 bg-primary-700/50 rounded w-1/3" />
                    <div className="h-3 bg-primary-700/50 rounded w-1/4" />
                </div>
            </div>
        </div>
    );

    const renderListSkeleton = () => (
        <div className="glass rounded-xl p-4 animate-pulse flex gap-4">
            <div className="w-16 h-16 bg-primary-700/50 rounded-xl flex-shrink-0" />
            <div className="flex-1 space-y-2">
                <div className="h-5 bg-primary-700/50 rounded w-1/2" />
                <div className="h-4 bg-primary-700/50 rounded w-full" />
                <div className="h-3 bg-primary-700/50 rounded w-1/3" />
            </div>
        </div>
    );

    const renderCommentSkeleton = () => (
        <div className="glass-light rounded-xl p-4 animate-pulse">
            <div className="flex gap-3">
                <div className="w-10 h-10 bg-primary-700/50 rounded-full flex-shrink-0" />
                <div className="flex-1 space-y-2">
                    <div className="flex justify-between">
                        <div className="h-4 bg-primary-700/50 rounded w-24" />
                        <div className="h-3 bg-primary-700/50 rounded w-20" />
                    </div>
                    <div className="h-4 bg-primary-700/50 rounded w-20" />
                    <div className="h-12 bg-primary-700/50 rounded w-full" />
                </div>
            </div>
        </div>
    );

    const renderDetailSkeleton = () => (
        <div className="space-y-6 animate-pulse">
            <div className="h-64 bg-primary-700/50 rounded-2xl" />
            <div className="space-y-3">
                <div className="h-8 bg-primary-700/50 rounded w-1/2" />
                <div className="h-5 bg-primary-700/50 rounded w-full" />
                <div className="h-5 bg-primary-700/50 rounded w-3/4" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="h-20 bg-primary-700/50 rounded-xl" />
                <div className="h-20 bg-primary-700/50 rounded-xl" />
            </div>
        </div>
    );

    const renderSkeleton = () => {
        switch (type) {
            case 'card':
                return renderCardSkeleton();
            case 'list':
                return renderListSkeleton();
            case 'comment':
                return renderCommentSkeleton();
            case 'detail':
                return renderDetailSkeleton();
            default:
                return renderCardSkeleton();
        }
    };

    return (
        <>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index}>{renderSkeleton()}</div>
            ))}
        </>
    );
}

export default LoadingSkeleton;
