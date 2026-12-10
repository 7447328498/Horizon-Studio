package com.horizonstudio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public class UpdateProfileRequest {

    @Size(max = 100, message = "First name must be under 100 characters")
    private String firstName;

    @Size(max = 100, message = "Last name must be under 100 characters")
    private String lastName;

    @Size(max = 150, message = "Display name must be under 150 characters")
    private String displayName;

    @Email(message = "Please provide a valid email address")
    private String email;

    @Size(max = 20, message = "Phone number must be under 20 characters")
    private String phone;

    @Size(max = 20, message = "Alternate phone must be under 20 characters")
    private String alternatePhone;

    @Size(max = 150, message = "Designation must be under 150 characters")
    private String designation;

    @Size(max = 150, message = "Department must be under 150 characters")
    private String department;

    @Size(max = 2000, message = "Bio must be under 2000 characters")
    private String bio;

    private String dateOfBirth;
    private String gender;

    @Size(max = 100, message = "City must be under 100 characters")
    private String city;

    @Size(max = 100, message = "State must be under 100 characters")
    private String state;

    @Size(max = 100, message = "Country must be under 100 characters")
    private String country;

    @Size(max = 500, message = "Office address must be under 500 characters")
    private String officeAddress;

    @Size(max = 255, message = "Website must be under 255 characters")
    private String website;

    @Size(max = 255, message = "LinkedIn URL must be under 255 characters")
    private String linkedinUrl;

    private String preferredLanguage;
    private String timeZone;

    public UpdateProfileRequest() {}

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAlternatePhone() { return alternatePhone; }
    public void setAlternatePhone(String alternatePhone) { this.alternatePhone = alternatePhone; }

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getOfficeAddress() { return officeAddress; }
    public void setOfficeAddress(String officeAddress) { this.officeAddress = officeAddress; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public String getLinkedinUrl() { return linkedinUrl; }
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }

    public String getPreferredLanguage() { return preferredLanguage; }
    public void setPreferredLanguage(String preferredLanguage) { this.preferredLanguage = preferredLanguage; }

    public String getTimeZone() { return timeZone; }
    public void setTimeZone(String timeZone) { this.timeZone = timeZone; }
}
