package com.maindorservices.service;

import com.maindorservices.model.ContactRequest;
import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class WhatsAppService {

    @Value("${twilio.account-sid}")
    private String accountSid;

    @Value("${twilio.auth-token}")
    private String authToken;

    @Value("${twilio.whatsapp-from}")
    private String fromNumber;

    @Value("${twilio.whatsapp-to}")
    private String toNumber;

    @PostConstruct
    public void init() {
        if (accountSid != null && !accountSid.isBlank() &&
            authToken  != null && !authToken.isBlank()) {
            Twilio.init(accountSid, authToken);
            log.info("Twilio initialisé avec succès");
        } else {
            log.warn("Twilio non configuré — les notifications WhatsApp seront désactivées");
        }
    }

    @Async
    public void sendContactNotification(ContactRequest request) {
        if (accountSid == null || accountSid.isBlank()) {
            log.info("WhatsApp ignoré (Twilio non configuré)");
            return;
        }
        try {
            String body = buildMessage(request);
            Message.creator(
                new PhoneNumber("whatsapp:" + toNumber),
                new PhoneNumber("whatsapp:" + fromNumber),
                body
            ).create();
            log.info("Notification WhatsApp envoyée pour la demande #{}", request.getId());
        } catch (Exception e) {
            log.error("Échec de l'envoi WhatsApp: {}", e.getMessage());
        }
    }

    private String buildMessage(ContactRequest req) {
        return """
            🔔 *Nouvelle demande — Main D'or Services*

            👤 *Nom :* %s
            📧 *Email :* %s
            📞 *Tél :* %s
            🧹 *Service :* %s
            📅 *Date souhaitée :* %s

            💬 *Message :*
            %s

            ➡️ Connectez-vous au tableau de bord pour répondre.
            """.formatted(
                req.getFullName(),
                req.getEmail(),
                req.getPhone(),
                req.getServiceType().name(),
                req.getPreferredDate() != null ? req.getPreferredDate() : "Non précisée",
                req.getMessage()
        );
    }
}
