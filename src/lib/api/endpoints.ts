import {
  AcceptInvitationRequest,
  AssignEmployeeRequest,
  AuthResponse,
  CancelServiceRequest,
  CompanyMembershipResponse,
  CompanyProfileRequest,
  CompanyProfileResponse,
  ContractAssignmentResponse,
  ContractHistoryResponse,
  ContractResponse,
  CreateCategoryRequest,
  CreateInvitationRequest,
  CreateProposalRequest,
  CreateReviewRequest,
  CreateServiceRequest,
  CreateSpecialtyRequest,
  CustomerProfileRequest,
  CustomerProfileResponse,
  ForgotPasswordRequest,
  IndividualProfileRequest,
  IndividualProfileResponse,
  InvitationResponse,
  LoginRequest,
  NotificationResponse,
  PermissionOverrideRequest,
  ProposalResponse,
  ProviderListFilters,
  ProviderListItem,
  ReasonRequest,
  RegisterRequest,
  ReplaceEmployeeRequest,
  ResetPasswordRequest,
  ReviewResponse,
  ServiceCategory,
  ServiceRequestResponse,
  ServiceSpecialty,
  UpdateCompanyApprovalRequest,
  UpdateContractStatusRequest,
  UpdateMembershipRoleRequest,
  UpdateServiceRequest,
  UpdateUserRequest,
  UserResponse,
  UUID,
} from "@/types/api";
import { apiRequest, tokenStorage } from "./client";

// ============================================================
// Auth
// ============================================================
export const authApi = {
  async register(payload: RegisterRequest): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: payload,
      auth: false,
    });
    tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async login(payload: LoginRequest): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: payload,
      auth: false,
    });
    tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async refresh(refreshToken: string): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/refresh", {
      method: "POST",
      body: { refreshToken },
      auth: false,
    });
    tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data;
  },

  async logout(): Promise<void> {
    const refreshToken = tokenStorage.getRefreshToken();
    try {
      if (refreshToken) {
        await apiRequest<void>("/auth/logout", {
          method: "POST",
          body: { refreshToken },
          skipRefresh: true,
        });
      }
    } finally {
      tokenStorage.clearTokens();
    }
  },

  forgotPassword(payload: ForgotPasswordRequest): Promise<void> {
    return apiRequest<void>("/auth/forgot-password", {
      method: "POST",
      body: payload,
      auth: false,
    });
  },

  resetPassword(payload: ResetPasswordRequest): Promise<void> {
    return apiRequest<void>("/auth/reset-password", {
      method: "POST",
      body: payload,
      auth: false,
    });
  },
};

// ============================================================
// Users
// ============================================================
export const usersApi = {
  me(): Promise<UserResponse> {
    return apiRequest<UserResponse>("/users/me");
  },

  updateMe(payload: UpdateUserRequest): Promise<UserResponse> {
    return apiRequest<UserResponse>("/users/me", {
      method: "PUT",
      body: payload,
    });
  },

  createCustomerProfile(
    payload: CustomerProfileRequest
  ): Promise<CustomerProfileResponse> {
    return apiRequest<CustomerProfileResponse>("/users/me/customer-profile", {
      method: "POST",
      body: payload,
    });
  },

  updateCustomerProfile(
    payload: CustomerProfileRequest
  ): Promise<CustomerProfileResponse> {
    return apiRequest<CustomerProfileResponse>("/users/me/customer-profile", {
      method: "PUT",
      body: payload,
    });
  },
};

// ============================================================
// Providers (Catalog & Individual)
// ============================================================
export const providersApi = {
  list(filters: ProviderListFilters = {}): Promise<ProviderListItem[]> {
    const params = new URLSearchParams();
    if (filters.categoryId) params.set("categoryId", filters.categoryId);
    if (filters.specialtyId) params.set("specialtyId", filters.specialtyId);
    if (filters.city) params.set("city", filters.city);
    if (filters.state) params.set("state", filters.state);
    if (filters.type) params.set("type", filters.type);
    const search = filters.query || filters.q;
    if (search) {
      params.set("q", search);
    }
    const qs = params.toString();
    return apiRequest<ProviderListItem[]>(`/providers${qs ? `?${qs}` : ""}`, {
      auth: false,
    });
  },

  createIndividual(
    payload: IndividualProfileRequest
  ): Promise<IndividualProfileResponse> {
    return apiRequest<IndividualProfileResponse>("/providers/individual", {
      method: "POST",
      body: payload,
    });
  },

  getMyIndividual(): Promise<IndividualProfileResponse> {
    return apiRequest<IndividualProfileResponse>("/providers/individual/me");
  },

  updateMyIndividual(
    payload: IndividualProfileRequest
  ): Promise<IndividualProfileResponse> {
    return apiRequest<IndividualProfileResponse>("/providers/individual/me", {
      method: "PUT",
      body: payload,
    });
  },

  addIndividualSpecialty(specialtyId: UUID): Promise<void> {
    return apiRequest<void>(
      `/providers/individual/me/specialties/${specialtyId}`,
      { method: "POST" }
    );
  },
};

// ============================================================
// Companies & RBAC
// ============================================================
export const companiesApi = {
  create(payload: CompanyProfileRequest): Promise<CompanyProfileResponse> {
    return apiRequest<CompanyProfileResponse>("/companies", {
      method: "POST",
      body: payload,
    });
  },

  myMemberships(): Promise<CompanyMembershipResponse[]> {
    return apiRequest<CompanyMembershipResponse[]>("/companies/me/memberships");
  },

  getById(companyId: UUID): Promise<CompanyProfileResponse> {
    return apiRequest<CompanyProfileResponse>(`/companies/${companyId}`);
  },

  update(
    companyId: UUID,
    payload: CompanyProfileRequest
  ): Promise<CompanyProfileResponse> {
    return apiRequest<CompanyProfileResponse>(`/companies/${companyId}`, {
      method: "PUT",
      body: payload,
    });
  },

  updateApproval(
    companyId: UUID,
    payload: UpdateCompanyApprovalRequest
  ): Promise<CompanyProfileResponse> {
    return apiRequest<CompanyProfileResponse>(
      `/companies/${companyId}/approval`,
      {
        method: "PATCH",
        body: payload,
      }
    );
  },

  listMemberships(companyId: UUID): Promise<CompanyMembershipResponse[]> {
    return apiRequest<CompanyMembershipResponse[]>(
      `/companies/${companyId}/memberships`
    );
  },

  createInvitation(
    companyId: UUID,
    payload: CreateInvitationRequest
  ): Promise<InvitationResponse> {
    return apiRequest<InvitationResponse>(
      `/companies/${companyId}/invitations`,
      {
        method: "POST",
        body: payload,
      }
    );
  },

  acceptInvitation(
    payload: AcceptInvitationRequest
  ): Promise<CompanyMembershipResponse> {
    return apiRequest<CompanyMembershipResponse>(
      "/companies/invitations/accept",
      {
        method: "POST",
        body: payload,
      }
    );
  },

  updateRole(
    companyId: UUID,
    membershipId: UUID,
    payload: UpdateMembershipRoleRequest
  ): Promise<CompanyMembershipResponse> {
    return apiRequest<CompanyMembershipResponse>(
      `/companies/${companyId}/memberships/${membershipId}/role`,
      {
        method: "PATCH",
        body: payload,
      }
    );
  },

  terminateMembership(companyId: UUID, membershipId: UUID): Promise<void> {
    return apiRequest<void>(
      `/companies/${companyId}/memberships/${membershipId}`,
      { method: "DELETE" }
    );
  },

  setPermissionOverride(
    companyId: UUID,
    membershipId: UUID,
    payload: PermissionOverrideRequest
  ): Promise<void> {
    return apiRequest<void>(
      `/companies/${companyId}/memberships/${membershipId}/permissions`,
      {
        method: "PUT",
        body: payload,
      }
    );
  },

  addCompanySpecialty(companyId: UUID, specialtyId: UUID): Promise<void> {
    return apiRequest<void>(
      `/companies/${companyId}/specialties/${specialtyId}`,
      { method: "POST" }
    );
  },

  addEmployeeSpecialty(
    companyId: UUID,
    membershipId: UUID,
    specialtyId: UUID
  ): Promise<void> {
    return apiRequest<void>(
      `/companies/${companyId}/memberships/${membershipId}/specialties/${specialtyId}`,
      { method: "POST" }
    );
  },
};

// ============================================================
// Categories & Specialties
// ============================================================
export const catalogApi = {
  listCategories(): Promise<ServiceCategory[]> {
    return apiRequest<ServiceCategory[]>("/categories", { auth: false });
  },

  createCategory(payload: CreateCategoryRequest): Promise<ServiceCategory> {
    return apiRequest<ServiceCategory>("/categories", {
      method: "POST",
      body: payload,
    });
  },

  listSpecialties(categoryId?: UUID): Promise<ServiceSpecialty[]> {
    const query = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : "";
    return apiRequest<ServiceSpecialty[]>(`/specialties${query}`, {
      auth: false,
    });
  },

  createSpecialty(payload: CreateSpecialtyRequest): Promise<ServiceSpecialty> {
    return apiRequest<ServiceSpecialty>("/specialties", {
      method: "POST",
      body: payload,
    });
  },
};

// ============================================================
// Service Requests
// ============================================================
export const serviceRequestsApi = {
  create(payload: CreateServiceRequest): Promise<ServiceRequestResponse> {
    return apiRequest<ServiceRequestResponse>("/service-requests", {
      method: "POST",
      body: payload,
    });
  },

  listOpen(): Promise<ServiceRequestResponse[]> {
    return apiRequest<ServiceRequestResponse[]>("/service-requests");
  },

  listMine(): Promise<ServiceRequestResponse[]> {
    return apiRequest<ServiceRequestResponse[]>("/service-requests/mine");
  },

  getById(requestId: UUID): Promise<ServiceRequestResponse> {
    return apiRequest<ServiceRequestResponse>(`/service-requests/${requestId}`);
  },

  update(
    requestId: UUID,
    payload: UpdateServiceRequest
  ): Promise<ServiceRequestResponse> {
    return apiRequest<ServiceRequestResponse>(
      `/service-requests/${requestId}`,
      {
        method: "PUT",
        body: payload,
      }
    );
  },

  cancel(
    requestId: UUID,
    payload: CancelServiceRequest = {}
  ): Promise<ServiceRequestResponse> {
    return apiRequest<ServiceRequestResponse>(
      `/service-requests/${requestId}/cancel`,
      {
        method: "POST",
        body: payload,
      }
    );
  },
};

// ============================================================
// Proposals
// ============================================================
export const proposalsApi = {
  createIndividual(
    requestId: UUID,
    payload: CreateProposalRequest
  ): Promise<ProposalResponse> {
    return apiRequest<ProposalResponse>(
      `/service-requests/${requestId}/proposals/individual`,
      {
        method: "POST",
        body: payload,
      }
    );
  },

  createCompany(
    requestId: UUID,
    companyId: UUID,
    payload: CreateProposalRequest
  ): Promise<ProposalResponse> {
    return apiRequest<ProposalResponse>(
      `/service-requests/${requestId}/proposals/company/${companyId}`,
      {
        method: "POST",
        body: payload,
      }
    );
  },

  listByRequest(requestId: UUID): Promise<ProposalResponse[]> {
    return apiRequest<ProposalResponse[]>(
      `/service-requests/${requestId}/proposals`
    );
  },

  accept(proposalId: UUID): Promise<ProposalResponse> {
    return apiRequest<ProposalResponse>(`/proposals/${proposalId}/accept`, {
      method: "POST",
    });
  },

  reject(
    proposalId: UUID,
    payload: ReasonRequest = {}
  ): Promise<ProposalResponse> {
    return apiRequest<ProposalResponse>(`/proposals/${proposalId}/reject`, {
      method: "POST",
      body: payload,
    });
  },

  withdraw(
    proposalId: UUID,
    payload: ReasonRequest = {}
  ): Promise<ProposalResponse> {
    return apiRequest<ProposalResponse>(`/proposals/${proposalId}/withdraw`, {
      method: "POST",
      body: payload,
    });
  },
};

// ============================================================
// Contracts & Reviews
// ============================================================
export const contractsApi = {
  listMine(): Promise<ContractResponse[]> {
    return apiRequest<ContractResponse[]>("/contracts/mine");
  },

  listMyIndividual(): Promise<ContractResponse[]> {
    return apiRequest<ContractResponse[]>("/contracts/individual/mine");
  },

  listByCompany(companyId: UUID): Promise<ContractResponse[]> {
    return apiRequest<ContractResponse[]>(`/companies/${companyId}/contracts`);
  },

  getById(contractId: UUID): Promise<ContractResponse> {
    return apiRequest<ContractResponse>(`/contracts/${contractId}`);
  },

  assignEmployee(
    contractId: UUID,
    payload: AssignEmployeeRequest
  ): Promise<ContractAssignmentResponse> {
    return apiRequest<ContractAssignmentResponse>(
      `/contracts/${contractId}/assignments`,
      {
        method: "POST",
        body: payload,
      }
    );
  },

  replaceEmployee(
    contractId: UUID,
    membershipId: UUID,
    payload: ReplaceEmployeeRequest
  ): Promise<ContractAssignmentResponse> {
    return apiRequest<ContractAssignmentResponse>(
      `/contracts/${contractId}/assignments/${membershipId}/replace`,
      {
        method: "POST",
        body: payload,
      }
    );
  },

  listAssignments(contractId: UUID): Promise<ContractAssignmentResponse[]> {
    return apiRequest<ContractAssignmentResponse[]>(
      `/contracts/${contractId}/assignments`
    );
  },

  updateStatus(
    contractId: UUID,
    payload: UpdateContractStatusRequest
  ): Promise<ContractResponse> {
    return apiRequest<ContractResponse>(`/contracts/${contractId}/status`, {
      method: "PATCH",
      body: payload,
    });
  },

  listHistory(contractId: UUID): Promise<ContractHistoryResponse[]> {
    return apiRequest<ContractHistoryResponse[]>(
      `/contracts/${contractId}/history`
    );
  },

  createReview(
    contractId: UUID,
    payload: CreateReviewRequest
  ): Promise<ReviewResponse> {
    return apiRequest<ReviewResponse>(`/contracts/${contractId}/review`, {
      method: "POST",
      body: payload,
    });
  },

  getReview(contractId: UUID): Promise<ReviewResponse> {
    return apiRequest<ReviewResponse>(`/contracts/${contractId}/review`);
  },
};

// ============================================================
// Notifications
// ============================================================
export const notificationsApi = {
  list(): Promise<NotificationResponse[]> {
    return apiRequest<NotificationResponse[]>("/notifications");
  },

  markRead(notificationId: UUID): Promise<void> {
    return apiRequest<void>(`/notifications/${notificationId}/read`, {
      method: "PATCH",
    });
  },
};
