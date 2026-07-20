import React, { useState, useEffect } from 'react';

const NotificationBadge = ({ count = 0, maxCount = 99, showZero = false, className = '' }) => {
    const [displayCount, setDisplayCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (count > 0 || showZero) {
            setDisplayCount(count > maxCount ? maxCount : count);
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }, [count, maxCount, showZero]);

    const formatCount = (num) => {
        if (num > maxCount) {
            return `${maxCount}+`;
        }
        return num.toString();
    };

    if (!isVisible) {
        return null;
    }

    return (
        <span
            className={`notification-badge ${className}`}
            data-count={displayCount}
            aria-label={`${displayCount} notifications`}
        >
            {formatCount(displayCount)}
        </span>
    );
};

export default NotificationBadge;
