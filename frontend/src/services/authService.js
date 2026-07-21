
export const login = async (payload) => {
  // TODO: Implement login API call
  const response = await api.post('/api/auth/login/', payload);
  return response.data;
};

export const register = async (payload) => {
  // TODO: Implement register API call
  const response = await api.post('/api/auth/register/', payload);
  return response.data;
};

export const refresh = async (payload) => {
  // TODO: Implement refresh API call
  const response = await api.post('/api/auth/refresh/', payload);
  return response.data;
};

export const me = async (payload) => {
  // TODO: Implement me API call
  const response = await api.post('/api/auth/me/', payload);
  return response.data;
};
