

export const poolSwitch = (currentPool, targetPool, entityIndex) => {
    const entity = currentPool[entityIndex]
    targetPool.push(entity);
    currentPool[entityIndex] = currentPool[currentPool.length - 1];
    currentPool.pop();
    return entity;
};
