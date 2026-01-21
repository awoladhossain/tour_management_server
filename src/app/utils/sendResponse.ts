interface TMeta {
  total: number;
}

interface TResponse<T> {
  statusCode: number;
  success: string;
  message: string;
  data: T;
  meta?: TMeta;
}

const sendResponse = () => {};

export default sendResponse;
