package com.horizonstudio.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "admin_notification_preferences")
public class AdminNotificationPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    // Property Notifications
    private Boolean propCreatedEmail = true;
    private Boolean propCreatedInApp = true;
    private Boolean propUpdatedEmail = false;
    private Boolean propUpdatedInApp = true;
    private Boolean propStatusChangedEmail = true;
    private Boolean propStatusChangedInApp = true;
    private Boolean propInquiryReceivedEmail = true;
    private Boolean propInquiryReceivedInApp = true;
    private Boolean propViewingRequestEmail = true;
    private Boolean propViewingRequestInApp = true;

    // Project Notifications
    private Boolean projNewEmail = true;
    private Boolean projNewInApp = true;
    private Boolean projUpdateEmail = false;
    private Boolean projUpdateInApp = true;
    private Boolean projMilestoneEmail = true;
    private Boolean projMilestoneInApp = true;
    private Boolean projDelayEmail = true;
    private Boolean projDelayInApp = true;

    // Lead & CRM Notifications
    private Boolean leadNewEmail = true;
    private Boolean leadNewInApp = true;
    private Boolean leadAssignedEmail = true;
    private Boolean leadAssignedInApp = true;
    private Boolean leadStatusChangedEmail = false;
    private Boolean leadStatusChangedInApp = true;
    private Boolean leadFollowupReminderEmail = true;
    private Boolean leadFollowupReminderInApp = true;

    // Client Notifications
    private Boolean clientNewEmail = true;
    private Boolean clientNewInApp = true;
    private Boolean clientAppointmentEmail = true;
    private Boolean clientAppointmentInApp = true;
    private Boolean clientDocUploadedEmail = true;
    private Boolean clientDocUploadedInApp = true;

    // Marketing Notifications
    private Boolean marketingTestimonialEmail = true;
    private Boolean marketingTestimonialInApp = true;
    private Boolean marketingContactFormEmail = true;
    private Boolean marketingContactFormInApp = true;

    // Security Notifications (Critical: forced true on emails for security)
    private Boolean secNewLoginEmail = true;
    private Boolean secNewLoginInApp = true;
    private Boolean secPasswordChangedEmail = true;
    private Boolean secPasswordChangedInApp = true;
    private Boolean sec2FAChangedEmail = true;
    private Boolean sec2FAChangedInApp = true;
    private Boolean secSessionRevokedEmail = true;
    private Boolean secSessionRevokedInApp = true;
    private Boolean secSuspiciousLoginEmail = true;
    private Boolean secSuspiciousLoginInApp = true;

    private LocalDateTime updatedAt = LocalDateTime.now();

    public AdminNotificationPreferences() {}

    public AdminNotificationPreferences(String username) {
        this.username = username;
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public Boolean getPropCreatedEmail() { return propCreatedEmail; }
    public void setPropCreatedEmail(Boolean propCreatedEmail) { this.propCreatedEmail = propCreatedEmail; }
    public Boolean getPropCreatedInApp() { return propCreatedInApp; }
    public void setPropCreatedInApp(Boolean propCreatedInApp) { this.propCreatedInApp = propCreatedInApp; }

    public Boolean getPropUpdatedEmail() { return propUpdatedEmail; }
    public void setPropUpdatedEmail(Boolean propUpdatedEmail) { this.propUpdatedEmail = propUpdatedEmail; }
    public Boolean getPropUpdatedInApp() { return propUpdatedInApp; }
    public void setPropUpdatedInApp(Boolean propUpdatedInApp) { this.propUpdatedInApp = propUpdatedInApp; }

    public Boolean getPropStatusChangedEmail() { return propStatusChangedEmail; }
    public void setPropStatusChangedEmail(Boolean propStatusChangedEmail) { this.propStatusChangedEmail = propStatusChangedEmail; }
    public Boolean getPropStatusChangedInApp() { return propStatusChangedInApp; }
    public void setPropStatusChangedInApp(Boolean propStatusChangedInApp) { this.propStatusChangedInApp = propStatusChangedInApp; }

    public Boolean getPropInquiryReceivedEmail() { return propInquiryReceivedEmail; }
    public void setPropInquiryReceivedEmail(Boolean propInquiryReceivedEmail) { this.propInquiryReceivedEmail = propInquiryReceivedEmail; }
    public Boolean getPropInquiryReceivedInApp() { return propInquiryReceivedInApp; }
    public void setPropInquiryReceivedInApp(Boolean propInquiryReceivedInApp) { this.propInquiryReceivedInApp = propInquiryReceivedInApp; }

    public Boolean getPropViewingRequestEmail() { return propViewingRequestEmail; }
    public void setPropViewingRequestEmail(Boolean propViewingRequestEmail) { this.propViewingRequestEmail = propViewingRequestEmail; }
    public Boolean getPropViewingRequestInApp() { return propViewingRequestInApp; }
    public void setPropViewingRequestInApp(Boolean propViewingRequestInApp) { this.propViewingRequestInApp = propViewingRequestInApp; }

    public Boolean getProjNewEmail() { return projNewEmail; }
    public void setProjNewEmail(Boolean projNewEmail) { this.projNewEmail = projNewEmail; }
    public Boolean getProjNewInApp() { return projNewInApp; }
    public void setProjNewInApp(Boolean projNewInApp) { this.projNewInApp = projNewInApp; }

    public Boolean getProjUpdateEmail() { return projUpdateEmail; }
    public void setProjUpdateEmail(Boolean projUpdateEmail) { this.projUpdateEmail = projUpdateEmail; }
    public Boolean getProjUpdateInApp() { return projUpdateInApp; }
    public void setProjUpdateInApp(Boolean projUpdateInApp) { this.projUpdateInApp = projUpdateInApp; }

    public Boolean getProjMilestoneEmail() { return projMilestoneEmail; }
    public void setProjMilestoneEmail(Boolean projMilestoneEmail) { this.projMilestoneEmail = projMilestoneEmail; }
    public Boolean getProjMilestoneInApp() { return projMilestoneInApp; }
    public void setProjMilestoneInApp(Boolean projMilestoneInApp) { this.projMilestoneInApp = projMilestoneInApp; }

    public Boolean getProjDelayEmail() { return projDelayEmail; }
    public void setProjDelayEmail(Boolean projDelayEmail) { this.projDelayEmail = projDelayEmail; }
    public Boolean getProjDelayInApp() { return projDelayInApp; }
    public void setProjDelayInApp(Boolean projDelayInApp) { this.projDelayInApp = projDelayInApp; }

    public Boolean getLeadNewEmail() { return leadNewEmail; }
    public void setLeadNewEmail(Boolean leadNewEmail) { this.leadNewEmail = leadNewEmail; }
    public Boolean getLeadNewInApp() { return leadNewInApp; }
    public void setLeadNewInApp(Boolean leadNewInApp) { this.leadNewInApp = leadNewInApp; }

    public Boolean getLeadAssignedEmail() { return leadAssignedEmail; }
    public void setLeadAssignedEmail(Boolean leadAssignedEmail) { this.leadAssignedEmail = leadAssignedEmail; }
    public Boolean getLeadAssignedInApp() { return leadAssignedInApp; }
    public void setLeadAssignedInApp(Boolean leadAssignedInApp) { this.leadAssignedInApp = leadAssignedInApp; }

    public Boolean getLeadStatusChangedEmail() { return leadStatusChangedEmail; }
    public void setLeadStatusChangedEmail(Boolean leadStatusChangedEmail) { this.leadStatusChangedEmail = leadStatusChangedEmail; }
    public Boolean getLeadStatusChangedInApp() { return leadStatusChangedInApp; }
    public void setLeadStatusChangedInApp(Boolean leadStatusChangedInApp) { this.leadStatusChangedInApp = leadStatusChangedInApp; }

    public Boolean getLeadFollowupReminderEmail() { return leadFollowupReminderEmail; }
    public void setLeadFollowupReminderEmail(Boolean leadFollowupReminderEmail) { this.leadFollowupReminderEmail = leadFollowupReminderEmail; }
    public Boolean getLeadFollowupReminderInApp() { return leadFollowupReminderInApp; }
    public void setLeadFollowupReminderInApp(Boolean leadFollowupReminderInApp) { this.leadFollowupReminderInApp = leadFollowupReminderInApp; }

    public Boolean getClientNewEmail() { return clientNewEmail; }
    public void setClientNewEmail(Boolean clientNewEmail) { this.clientNewEmail = clientNewEmail; }
    public Boolean getClientNewInApp() { return clientNewInApp; }
    public void setClientNewInApp(Boolean clientNewInApp) { this.clientNewInApp = clientNewInApp; }

    public Boolean getClientAppointmentEmail() { return clientAppointmentEmail; }
    public void setClientAppointmentEmail(Boolean clientAppointmentEmail) { this.clientAppointmentEmail = clientAppointmentEmail; }
    public Boolean getClientAppointmentInApp() { return clientAppointmentInApp; }
    public void setClientAppointmentInApp(Boolean clientAppointmentInApp) { this.clientAppointmentInApp = clientAppointmentInApp; }

    public Boolean getClientDocUploadedEmail() { return clientDocUploadedEmail; }
    public void setClientDocUploadedEmail(Boolean clientDocUploadedEmail) { this.clientDocUploadedEmail = clientDocUploadedEmail; }
    public Boolean getClientDocUploadedInApp() { return clientDocUploadedInApp; }
    public void setClientDocUploadedInApp(Boolean clientDocUploadedInApp) { this.clientDocUploadedInApp = clientDocUploadedInApp; }

    public Boolean getMarketingTestimonialEmail() { return marketingTestimonialEmail; }
    public void setMarketingTestimonialEmail(Boolean marketingTestimonialEmail) { this.marketingTestimonialEmail = marketingTestimonialEmail; }
    public Boolean getMarketingTestimonialInApp() { return marketingTestimonialInApp; }
    public void setMarketingTestimonialInApp(Boolean marketingTestimonialInApp) { this.marketingTestimonialInApp = marketingTestimonialInApp; }

    public Boolean getMarketingContactFormEmail() { return marketingContactFormEmail; }
    public void setMarketingContactFormEmail(Boolean marketingContactFormEmail) { this.marketingContactFormEmail = marketingContactFormEmail; }
    public Boolean getMarketingContactFormInApp() { return marketingContactFormInApp; }
    public void setMarketingContactFormInApp(Boolean marketingContactFormInApp) { this.marketingContactFormInApp = marketingContactFormInApp; }

    public Boolean getSecNewLoginEmail() { return secNewLoginEmail; }
    public void setSecNewLoginEmail(Boolean secNewLoginEmail) { this.secNewLoginEmail = secNewLoginEmail; }
    public Boolean getSecNewLoginInApp() { return secNewLoginInApp; }
    public void setSecNewLoginInApp(Boolean secNewLoginInApp) { this.secNewLoginInApp = secNewLoginInApp; }

    public Boolean getSecPasswordChangedEmail() { return secPasswordChangedEmail; }
    public void setSecPasswordChangedEmail(Boolean secPasswordChangedEmail) { this.secPasswordChangedEmail = secPasswordChangedEmail; }
    public Boolean getSecPasswordChangedInApp() { return secPasswordChangedInApp; }
    public void setSecPasswordChangedInApp(Boolean secPasswordChangedInApp) { this.secPasswordChangedInApp = secPasswordChangedInApp; }

    public Boolean getSec2FAChangedEmail() { return sec2FAChangedEmail; }
    public void setSec2FAChangedEmail(Boolean sec2FAChangedEmail) { this.sec2FAChangedEmail = sec2FAChangedEmail; }
    public Boolean getSec2FAChangedInApp() { return sec2FAChangedInApp; }
    public void setSec2FAChangedInApp(Boolean sec2FAChangedInApp) { this.sec2FAChangedInApp = sec2FAChangedInApp; }

    public Boolean getSecSessionRevokedEmail() { return secSessionRevokedEmail; }
    public void setSecSessionRevokedEmail(Boolean secSessionRevokedEmail) { this.secSessionRevokedEmail = secSessionRevokedEmail; }
    public Boolean getSecSessionRevokedInApp() { return secSessionRevokedInApp; }
    public void setSecSessionRevokedInApp(Boolean secSessionRevokedInApp) { this.secSessionRevokedInApp = secSessionRevokedInApp; }

    public Boolean getSecSuspiciousLoginEmail() { return secSuspiciousLoginEmail; }
    public void setSecSuspiciousLoginEmail(Boolean secSuspiciousLoginEmail) { this.secSuspiciousLoginEmail = secSuspiciousLoginEmail; }
    public Boolean getSecSuspiciousLoginInApp() { return secSuspiciousLoginInApp; }
    public void setSecSuspiciousLoginInApp(Boolean secSuspiciousLoginInApp) { this.secSuspiciousLoginInApp = secSuspiciousLoginInApp; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
