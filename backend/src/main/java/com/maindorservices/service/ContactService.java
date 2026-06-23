package com.maindorservices.service;

import com.maindorservices.dto.ContactRequestDto;
import com.maindorservices.model.ContactRequest;
import com.maindorservices.repository.ContactRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRequestRepository repository;
    private final EmailService emailService;
    private final WhatsAppService whatsAppService;

    public ContactRequest submit(ContactRequestDto dto) {
        ContactRequest entity = ContactRequest.builder()
                .fullName(dto.getFullName())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .serviceType(dto.getServiceType())
                .message(dto.getMessage())
                .preferredDate(dto.getPreferredDate())
                .build();

        ContactRequest saved = repository.save(entity);

        // Send notifications asynchronously
        emailService.sendContactNotification(saved);
        emailService.sendConfirmationToClient(saved);
        whatsAppService.sendContactNotification(saved);

        return saved;
    }
}
