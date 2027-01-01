// Tipos TypeScript alinhados ao Catálogo de Endpoints e Modelo de Dados da Casa Certa API (/api/v1)

export type UUID = string;

export interface ApiError {
  timestamp?: string;
  status: number;
  error?: string;
  code?: string;
  message: string;
  path?: string;
  fieldErrors?: Record<string, string>;
}

// ============================================================
// Auth
// ============================================================
export type PlatformRole = "USER" | "PLATFORM_ADMIN";

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  createCustomerProfile?: boolean;
  city?: string;
  state?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: UUID;
  fullName: string;
  email: string;
  platformRole: PlatformRole;
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresInSeconds: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface LogoutRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

// ============================================================
// Users & Customer Profile
// ============================================================
export interface UserResponse {
  id?: UUID;
  userId?: UUID;
  fullName: string;
  email: string;
  phone?: string | null;
  platformRole: PlatformRole;
  hasCustomerProfile: boolean;
  city?: string | null;
  state?: string | null;
  status?: string;
}

export interface UpdateUserRequest {
  fullName: string;
  phone?: string;
}

export interface CustomerProfileRequest {
  city?: string;
  state?: string;
  neighborhood?: string;
}

export interface CustomerProfileResponse {
  id?: UUID;
  userId?: UUID;
  city?: string | null;
  state?: string | null;
  neighborhood?: string | null;
}

// ============================================================
// Providers (Catalog + Individual)
// ============================================================
export type ProviderType = "INDIVIDUAL" | "COMPANY";

export interface ProviderListFilters {
  categoryId?: UUID;
  specialtyId?: UUID;
  city?: string;
  state?: string;
  query?: string;
  q?: string;
  type?: ProviderType;
}

export interface ProviderListItem {
  id: UUID;
  providerId?: UUID;
  providerType: ProviderType;
  displayName?: string;
  name?: string;
  tradeName?: string | null;
  legalName?: string | null;
  bio?: string | null;
  description?: string | null;
  city?: string | null;
  state?: string | null;
  neighborhood?: string | null;
  serviceRadiusKm?: number | null;
  averageRating?: number | null;
  reviewCount?: number | null;
  specialties?: ServiceSpecialty[];
  approvalStatus?: ApprovalStatus;
}

export interface IndividualProfileRequest {
  bio?: string;
  city: string;
  state: string;
  neighborhood?: string;
  serviceRadiusKm?: number | null;
}

export interface IndividualProfileResponse {
  id: UUID;
  providerId?: UUID;
  userId?: UUID;
  bio?: string | null;
  city: string;
  state: string;
  neighborhood?: string | null;
  serviceRadiusKm?: number | null;
  specialties?: ServiceSpecialty[];
}

// ============================================================
// Companies, Memberships, Invitations & RBAC
// ============================================================
export type RoleCode = "OWNER" | "ADMIN" | "SUPERVISOR" | "EMPLOYEE";

export type PermissionCode =
  | "COMPANY_MANAGE"
  | "EMPLOYEE_MANAGE"
  | "PERMISSION_MANAGE"
  | "PROPOSAL_SEND"
  | "PROPOSAL_MANAGE"
  | "CONTRACT_ASSIGN"
  | "CONTRACT_VIEW"
  | "EXECUTION_UPDATE";

export type OverrideEffect = "GRANT" | "REVOKE";

export type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";

export type MembershipStatus = "ACTIVE" | "INACTIVE" | "TERMINATED";

export type InvitationStatus = "PENDING" | "ACCEPTED" | "EXPIRED" | "CANCELLED";

export interface CompanyProfileRequest {
  legalName: string;
  tradeName?: string;
  cnpj: string;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  city: string;
  state: string;
  neighborhood?: string;
  serviceRadiusKm?: number | null;
}

export interface CompanyProfileResponse {
  id: UUID;
  providerId?: UUID;
  legalName: string;
  tradeName?: string | null;
  cnpj: string;
  description?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  city: string;
  state: string;
  neighborhood?: string | null;
  serviceRadiusKm?: number | null;
  approvalStatus: ApprovalStatus;
  specialties?: ServiceSpecialty[];
}

export interface UpdateCompanyApprovalRequest {
  approvalStatus: ApprovalStatus;
}

export interface CompanyMembershipResponse {
  id?: UUID;
  membershipId?: UUID;
  companyId: UUID;
  companyName?: string;
  tradeName?: string | null;
  legalName?: string | null;
  userId?: UUID;
  userFullName?: string;
  userEmail?: string;
  roleCode: RoleCode;
  status: MembershipStatus;
  joinedAt?: string;
  leftAt?: string | null;
}

export interface CreateInvitationRequest {
  email: string;
  roleCode: RoleCode;
}

export interface InvitationResponse {
  id?: UUID;
  companyId?: UUID;
  email: string;
  roleCode: RoleCode;
  status: InvitationStatus;
  token?: string;
  expiresAt?: string;
}

export interface AcceptInvitationRequest {
  token: string;
}

export interface UpdateMembershipRoleRequest {
  roleCode: RoleCode;
}

export interface PermissionOverrideRequest {
  permissionCode: PermissionCode;
  effect: OverrideEffect;
}

// ============================================================
// Categories & Specialties
// ============================================================
export interface ServiceCategory {
  id: UUID;
  name: string;
  slug: string;
  description?: string | null;
  active: boolean;
}

export interface CreateCategoryRequest {
  name: string;
  slug: string;
  description?: string;
}

export interface ServiceSpecialty {
  id: UUID;
  categoryId: UUID;
  name: string;
  description?: string | null;
  active: boolean;
}

export interface CreateSpecialtyRequest {
  categoryId: UUID;
  name: string;
  description?: string;
}

// ============================================================
// Service Requests
// ============================================================
export type ServiceRequestStatus =
  | "OPEN"
  | "RECEIVING_PROPOSALS"
  | "CONTRACTED"
  | "CANCELLED";

export interface CreateServiceRequest {
  categoryId: UUID;
  specialtyId?: UUID | null;
  title: string;
  description: string;
  addressLine?: string;
  neighborhood?: string;
  city: string;
  state: string;
  imageUrls?: string[];
}

export interface UpdateServiceRequest {
  categoryId?: UUID;
  specialtyId?: UUID | null;
  title: string;
  description: string;
  addressLine?: string;
  neighborhood?: string;
  city: string;
  state: string;
  imageUrls?: string[];
}

export interface CancelServiceRequest {
  reason?: string;
}

export interface ServiceRequestResponse {
  id: UUID;
  customerId?: UUID;
  customerName?: string;
  categoryId: UUID;
  categoryName?: string;
  specialtyId?: UUID | null;
  specialtyName?: string | null;
  title: string;
  description: string;
  addressLine?: string | null;
  neighborhood?: string | null;
  city: string;
  state: string;
  status: ServiceRequestStatus;
  proposalCount?: number;
  imageUrls?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// ============================================================
// Proposals
// ============================================================
export type ProposalStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "AUTO_REJECTED"
  | "WITHDRAWN";

export interface CreateProposalRequest {
  amount: number;
  description: string;
  estimatedDays: number;
}

export interface ReasonRequest {
  reason?: string;
}

export interface ProposalResponse {
  id: UUID;
  serviceRequestId: UUID;
  providerId: UUID;
  providerType?: ProviderType;
  providerName?: string;
  contractId?: UUID | null;
  submittedByUserId?: UUID;
  amount: number;
  description: string;
  estimatedDays: number;
  status: ProposalStatus;
  createdAt?: string;
}

// ============================================================
// Contracts, Assignments, History & Reviews
// ============================================================
export type ContractStatus =
  | "ACTIVE"
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type AssignmentStatus = "ACTIVE" | "REPLACED" | "REMOVED";

export interface ContractResponse {
  id: UUID;
  serviceRequestId: UUID;
  serviceRequestTitle?: string;
  proposalId: UUID;
  customerId?: UUID;
  customerName?: string;
  providerId: UUID;
  companyId?: UUID | null;
  providerType?: ProviderType;
  providerName?: string;
  agreedAmount: number;
  status: ContractStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface AssignEmployeeRequest {
  membershipId: UUID;
}

export interface ReplaceEmployeeRequest {
  newMembershipId: UUID;
  reason: string;
}

export interface UpdateContractStatusRequest {
  status: "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  notes?: string;
}

export interface ContractAssignmentResponse {
  id: UUID;
  contractId: UUID;
  membershipId: UUID;
  employeeName?: string;
  employeeEmail?: string;
  status: AssignmentStatus;
  replacementReason?: string | null;
  assignedAt?: string;
  replacedAt?: string | null;
}

export interface ContractHistoryResponse {
  id: UUID;
  contractId?: UUID;
  eventType?: string;
  action?: string;
  previousStatus?: string | null;
  newStatus?: string | null;
  notes?: string | null;
  createdAt?: string;
}

export interface CreateReviewRequest {
  evaluatedProviderId?: UUID | null;
  evaluatedEmployeeMembershipId?: UUID | null;
  rating: number;
  comment?: string;
}

export interface ReviewResponse {
  id: UUID;
  contractId: UUID;
  evaluatedProviderId?: UUID | null;
  evaluatedEmployeeMembershipId?: UUID | null;
  rating: number;
  comment?: string | null;
  createdAt?: string;
}

// ============================================================
// Notifications
// ============================================================
export interface NotificationResponse {
  id: UUID;
  title?: string;
  message: string;
  type?: string;
  read: boolean;
  createdAt?: string;
}
