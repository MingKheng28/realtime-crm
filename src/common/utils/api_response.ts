export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  errors: unknown;
}

export const success_response = <T>(
  message: string,
  data: T,
): ApiResponse<T> => {
  return {
    success: true,
    message,
    data,
    errors: null,
  };
};

export const error_response = (
  message: string,
  errors: unknown = null,
): ApiResponse<null> => {
  return {
    success: false,
    message,
    data: null,
    errors,
  };
};