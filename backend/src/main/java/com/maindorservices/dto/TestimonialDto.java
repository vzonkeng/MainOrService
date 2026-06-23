package com.maindorservices.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class TestimonialDto {

    @NotBlank(message = "Le nom est obligatoire")
    @Size(min = 2, max = 100)
    private String authorName;

    @Size(max = 100)
    private String role;

    @NotBlank(message = "Le message est obligatoire")
    @Size(min = 10, max = 1000)
    private String message;

    @Min(1) @Max(5)
    private int rating;
}
