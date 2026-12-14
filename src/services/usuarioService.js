import api from './api';

const extraerError = (error, mensajePorDefecto) => {
  if (error.response?.data) {
    if (typeof error.response.data === 'string') {
      return error.response.data;
    }
    return error.response.data.error || error.response.data.message || mensajePorDefecto;
  }
  return error.message || mensajePorDefecto;
};

export const listarUsuarios = async () => {
  try {
    const response = await api.get('/usuarios');
    return response.data;
  } catch (error) {
    throw new Error(extraerError(error, 'Error al obtener la lista de usuarios'));
  }
};

export const obtenerUsuarioPorId = async (id) => {
  try {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(extraerError(error, `Error al obtener el usuario con ID ${id}`));
  }
};

export const crearUsuario = async (usuario) => {
  try {
    const response = await api.post('/usuarios', usuario);
    return response.data;
  } catch (error) {
    throw new Error(extraerError(error, 'Error al crear el usuario'));
  }
};

export const actualizarUsuario = async (id, datos) => {
  try {
    const response = await api.put(`/usuarios/${id}`, datos);
    return response.data;
  } catch (error) {
    throw new Error(extraerError(error, `Error al actualizar el usuario con ID ${id}`));
  }
};

export const eliminarUsuario = async (id) => {
  try {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(extraerError(error, `Error al eliminar el usuario con ID ${id}`));
  }
};