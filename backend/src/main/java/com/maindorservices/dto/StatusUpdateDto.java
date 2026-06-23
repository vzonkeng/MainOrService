package com.maindorservices.dto;

import com.maindorservices.model.ContactRequest.RequestStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateDto {
    @NotNull
    private RequestStatus status;
}
