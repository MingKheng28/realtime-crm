export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  errors: string[] | null;
}

export const success_response = <T>(
  data: T,
  message: string = 'Success',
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
  errors: string[] | null = null,
): ApiResponse<null> => {
  return {
    success: false,
    message,
    data: null,
    errors,
  };
};
