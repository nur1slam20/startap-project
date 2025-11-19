// API client for frontend
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

class ApiClient {
  private getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: "An error occurred",
      }));
      throw new Error(error.error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async register(data: { name: string; email: string; password: string }) {
    const result = await this.request<{
      token: string;
      user: { id: string; name: string; email: string; role: string };
    }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (result.token && typeof window !== "undefined") {
      localStorage.setItem("token", result.token);
    }
    return result;
  }

  async login(data: { email: string; password: string }) {
    const result = await this.request<{
      token: string;
      user: { id: string; name: string; email: string; role: string };
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (result.token && typeof window !== "undefined") {
      localStorage.setItem("token", result.token);
    }
    return result;
  }

  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
  }

  async getCurrentUser() {
    return this.request<{ user: any }>("/auth/me");
  }

  // Reports
  async uploadReport(file: File, title?: string) {
    const formData = new FormData();
    formData.append("file", file);
    if (title) formData.append("title", title);

    const token = this.getToken();
    const response = await fetch(`${API_URL}/reports/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: "Upload failed",
      }));
      throw new Error(error.error || "Upload failed");
    }

    return response.json();
  }

  async getReports() {
    return this.request<{ reports: any[] }>("/reports");
  }

  async getReport(id: string) {
    return this.request<{ report: any }>(`/reports/${id}`);
  }

  async deleteReport(id: string) {
    return this.request<{ message: string }>(`/reports/${id}`, {
      method: "DELETE",
    });
  }

  // Insights
  async generateInsights(data: {
    text: string;
    reportId?: string;
    type?: string;
  }) {
    return this.request<{ insights?: any[]; insight?: any; analysis?: any }>(
      "/insights/generate",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
  }

  async getInsights(params?: { sprintId?: string; type?: string; limit?: number }) {
    const query = new URLSearchParams();
    if (params?.sprintId) query.append("sprintId", params.sprintId);
    if (params?.type) query.append("type", params.type);
    if (params?.limit) query.append("limit", params.limit.toString());

    const queryString = query.toString();
    return this.request<{ insights: any[] }>(
      `/insights${queryString ? `?${queryString}` : ""}`
    );
  }

  // Sprints
  async createSprint(data: {
    name?: string;
    startDate?: Date;
    endDate?: Date;
    metrics?: any;
  }) {
    return this.request<{ sprint: any }>("/sprints", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getSprints() {
    return this.request<{ sprints: any[] }>("/sprints");
  }

  async getSprint(id: string) {
    return this.request<{ sprint: any; insights: any[]; reports: any[] }>(
      `/sprints/${id}`
    );
  }

  async updateSprintMetrics(id: string, metrics: any) {
    return this.request<{ sprint: any }>(`/sprints/${id}/metrics`, {
      method: "PATCH",
      body: JSON.stringify(metrics),
    });
  }

  // Users
  async getProfile() {
    return this.request<{ user: any; stats: any }>("/users/profile");
  }

  async updateProfile(data: any) {
    return this.request<{ user: any }>("/users/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiClient();



