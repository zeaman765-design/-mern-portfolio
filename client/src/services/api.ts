import axios from 'axios';
import type {
  ApiResponse,
  ContactFormValues,
  ContactSubmitData,
  HealthResponse,
  Project,
  ValidationFieldError,
} from '../types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export class ApiClientError extends Error {
  public readonly statusCode?: number;
  public readonly fieldErrors?: ValidationFieldError[];
  public readonly isCanceled: boolean;

  constructor(
    message: string,
    options?: {
      statusCode?: number;
      fieldErrors?: ValidationFieldError[];
      isCanceled?: boolean;
    }
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = options?.statusCode;
    this.fieldErrors = options?.fieldErrors;
    this.isCanceled = options?.isCanceled ?? false;
    Object.setPrototypeOf(this, ApiClientError.prototype);
  }
}

export function parseApiError(error: unknown): ApiClientError {
  if (axios.isCancel(error)) {
    return new ApiClientError('Request canceled', { isCanceled: true });
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new ApiClientError(
        'The server took too long to respond. Please try again.',
        { statusCode: 408 }
      );
    }

    if (!error.response) {
      return new ApiClientError(
        'Unable to reach the backend server. Please verify that the API server is running.'
      );
    }

    const status = error.response.status;
    const payload = error.response.data as ApiResponse<unknown> | undefined;

    if (status === 429) {
      return new ApiClientError(
        payload?.message || 'Too many requests. Please wait a few minutes before trying again.',
        { statusCode: 429 }
      );
    }

    return new ApiClientError(
      payload?.message || `Request failed with status ${status}.`,
      {
        statusCode: status,
        fieldErrors: payload?.errors,
      }
    );
  }

  if (error instanceof Error) {
    return new ApiClientError(error.message);
  }

  return new ApiClientError('An unexpected error occurred.');
}

export async function checkHealth(signal?: AbortSignal): Promise<HealthResponse> {
  try {
    const response = await apiClient.get<HealthResponse>('/health', { signal });
    return response.data;
  } catch (error) {
    throw parseApiError(error);
  }
}

export async function fetchProjects(
  signal?: AbortSignal
): Promise<ApiResponse<Project[]>> {
  try {
    const response = await apiClient.get<ApiResponse<Project[]>>('/projects', {
      signal,
    });
    return response.data;
  } catch (error) {
    throw parseApiError(error);
  }
}

export async function fetchProjectBySlug(
  slug: string,
  signal?: AbortSignal
): Promise<ApiResponse<Project>> {
  try {
    const response = await apiClient.get<ApiResponse<Project>>(
      `/projects/${encodeURIComponent(slug)}`,
      { signal }
    );
    return response.data;
  } catch (error) {
    throw parseApiError(error);
  }
}

export async function submitContact(
  payload: ContactFormValues
): Promise<ApiResponse<ContactSubmitData>> {
  try {
    const response = await apiClient.post<ApiResponse<ContactSubmitData>>(
      '/contact',
      payload
    );
    return response.data;
  } catch (error) {
    throw parseApiError(error);
  }
}

