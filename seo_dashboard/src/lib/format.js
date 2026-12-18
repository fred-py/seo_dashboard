// Displays city name  only on ui
export const cityName = (location) =>
    String(location).split(',')[0].trim();

// Removes underscore on display only 
export const removeUnderscore = (service) =>
    String(service).replace(/_/g, ' ')
