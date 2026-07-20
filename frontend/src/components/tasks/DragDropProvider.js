import React, { createContext, useContext, useState } from 'react';

const DragDropContext = createContext();

export const useDragDrop = () => {
    const context = useContext(DragDropContext);
    if (!context) {
        throw new Error('useDragDrop must be used within DragDropProvider');
    }
    return context;
};

const DragDropProvider = ({ children }) => {
    const [draggedItem, setDraggedItem] = useState(null);
    const [dropTarget, setDropTarget] = useState(null);

    const handleDragStart = (item, sourceContainer) => {
        setDraggedItem({
            ...item,
            sourceContainer
        });
    };

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    const handleDragEnter = (targetContainer) => {
        setDropTarget(targetContainer);
    };

    const handleDragLeave = () => {
        setDropTarget(null);
    };

    const handleDrop = (event, targetContainer, onDrop) => {
        event.preventDefault();

        if (draggedItem && targetContainer) {
            onDrop(draggedItem, targetContainer);
        }

        setDraggedItem(null);
        setDropTarget(null);
    };

    const handleDragEnd = () => {
        setDraggedItem(null);
        setDropTarget(null);
    };

    const value = {
        draggedItem,
        dropTarget,
        handleDragStart,
        handleDragOver,
        handleDragEnter,
        handleDragLeave,
        handleDrop,
        handleDragEnd
    };

    return (
        <DragDropContext.Provider value={value}>
            {children}
        </DragDropContext.Provider>
    );
};

export default DragDropProvider;
