package com.maindorservices.dto;

import com.maindorservices.model.ContactRequest.ServiceType;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ContactRequestDto {

    @NotBlank @Size(min = 3, max = 100)
    private String fullName;

    @NotBlank @Email
    private String email;

    @NotBlank
    private String phone;

    @NotNull
    private ServiceType serviceType;

    @NotBlank @Size(min = 20, max = 2000)
    private String message;

    private String preferredDate;
}
