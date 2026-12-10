package com.horizonstudio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public class UpdateCompanyRequest {

    @Size(max = 200, message = "Company name must be under 200 characters")
    private String companyName;

    @Email(message = "Please provide a valid company email")
    private String companyEmail;

    @Size(max = 20, message = "Company phone must be under 20 characters")
    private String companyPhone;

    @Size(max = 255, message = "Company website must be under 255 characters")
    private String companyWebsite;

    @Size(max = 50, message = "RERA number must be under 50 characters")
    private String reraNumber;

    @Size(max = 50, message = "GST number must be under 50 characters")
    private String gstNumber;

    @Size(max = 50, message = "Registration number must be under 50 characters")
    private String companyRegistrationNumber;

    @Size(max = 2000, message = "Company description must be under 2000 characters")
    private String companyDescription;

    public UpdateCompanyRequest() {}

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getCompanyEmail() { return companyEmail; }
    public void setCompanyEmail(String companyEmail) { this.companyEmail = companyEmail; }

    public String getCompanyPhone() { return companyPhone; }
    public void setCompanyPhone(String companyPhone) { this.companyPhone = companyPhone; }

    public String getCompanyWebsite() { return companyWebsite; }
    public void setCompanyWebsite(String companyWebsite) { this.companyWebsite = companyWebsite; }

    public String getReraNumber() { return reraNumber; }
    public void setReraNumber(String reraNumber) { this.reraNumber = reraNumber; }

    public String getGstNumber() { return gstNumber; }
    public void setGstNumber(String gstNumber) { this.gstNumber = gstNumber; }

    public String getCompanyRegistrationNumber() { return companyRegistrationNumber; }
    public void setCompanyRegistrationNumber(String companyRegistrationNumber) { this.companyRegistrationNumber = companyRegistrationNumber; }

    public String getCompanyDescription() { return companyDescription; }
    public void setCompanyDescription(String companyDescription) { this.companyDescription = companyDescription; }
}
