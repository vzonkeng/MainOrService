package com.maindorservices.service;

import com.maindorservices.model.ContactRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.to}")
    private String managerEmail;

    @Value("${app.mail.from}")
    private String fromEmail;

    @Async
    public void sendContactNotification(ContactRequest request) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(managerEmail);
            helper.setSubject("🔔 Nouvelle demande de devis — " + request.getServiceType().name());

            String html = buildEmailHtml(request);
            helper.setText(html, true);

            mailSender.send(message);
            log.info("Email de notification envoyé pour la demande #{}", request.getId());
        } catch (MessagingException e) {
            log.error("Échec de l'envoi de l'email pour la demande #{}: {}", request.getId(), e.getMessage());
        }
    }

    @Async
    public void sendConfirmationToClient(ContactRequest request) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail, "Main D'or Services");
            helper.setTo(request.getEmail());
            helper.setSubject("✅ Votre demande a bien été reçue — Main D'or Services");

            String html = buildConfirmationHtml(request);
            helper.setText(html, true);

            mailSender.send(message);
            log.info("Email de confirmation envoyé au client {}", request.getEmail());
        } catch (Exception e) {
            log.error("Échec de l'envoi de la confirmation au client: {}", e.getMessage());
        }
    }

    private String buildEmailHtml(ContactRequest req) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
        return """
            <!DOCTYPE html>
            <html lang="fr">
            <head><meta charset="UTF-8">
            <style>
              body { font-family: Inter, Arial, sans-serif; background: #f4f4f4; margin:0; padding:0; }
              .wrapper { max-width:600px; margin:24px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,.1); }
              .header { background:linear-gradient(135deg,#152A6E,#1E3A8A); padding:32px 40px; text-align:center; }
              .header h1 { color:#D4AF37; font-size:22px; margin:0 0 6px; font-family:Georgia,serif; }
              .header p { color:rgba(255,255,255,.75); font-size:13px; margin:0; }
              .body { padding:32px 40px; }
              .label { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1px; color:#9CA3AF; margin-bottom:4px; }
              .value { font-size:15px; color:#1F2937; margin-bottom:20px; }
              .message-box { background:#F9FAFB; border-left:4px solid #D4AF37; padding:16px 20px; border-radius:0 8px 8px 0; margin-bottom:20px; font-size:14px; color:#4B5563; line-height:1.7; }
              .badge { display:inline-block; padding:4px 12px; border-radius:50px; background:#FBF5D8; color:#8a6000; font-size:12px; font-weight:700; border:1px solid #D4AF37; }
              .footer { background:#F3F4F6; padding:16px 40px; text-align:center; font-size:12px; color:#9CA3AF; }
              .btn { display:inline-block; padding:12px 28px; background:linear-gradient(135deg,#F0D060,#D4AF37); color:#2a1f00; font-weight:700; border-radius:8px; text-decoration:none; margin-top:16px; }
            </style>
            </head>
            <body>
            <div class="wrapper">
              <div class="header">
                <h1>🔔 Nouvelle demande de devis</h1>
                <p>Reçue le %s</p>
              </div>
              <div class="body">
                <div class="label">Nom complet</div>
                <div class="value">%s</div>
                <div class="label">Email</div>
                <div class="value"><a href="mailto:%s">%s</a></div>
                <div class="label">Téléphone</div>
                <div class="value"><a href="tel:%s">%s</a></div>
                <div class="label">Type de service</div>
                <div class="value"><span class="badge">%s</span></div>
                <div class="label">Date souhaitée</div>
                <div class="value">%s</div>
                <div class="label">Message</div>
                <div class="message-box">%s</div>
                <a href="http://localhost:4200/admin/dashboard" class="btn">Voir le tableau de bord →</a>
              </div>
              <div class="footer">Main D'or Services — Système de gestion des demandes</div>
            </div>
            </body>
            </html>
            """.formatted(
                req.getCreatedAt() != null ? fmt.format(req.getCreatedAt()) : "—",
                req.getFullName(),
                req.getEmail(), req.getEmail(),
                req.getPhone(), req.getPhone(),
                req.getServiceType().name(),
                req.getPreferredDate() != null ? req.getPreferredDate() : "Non précisée",
                req.getMessage()
        );
    }

    private String buildConfirmationHtml(ContactRequest req) {
        return """
            <!DOCTYPE html>
            <html lang="fr">
            <head><meta charset="UTF-8">
            <style>
              body { font-family: Inter, Arial, sans-serif; background:#f4f4f4; margin:0; padding:0; }
              .wrapper { max-width:600px; margin:24px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,.1); }
              .header { background:linear-gradient(135deg,#152A6E,#1E3A8A); padding:40px; text-align:center; }
              .logo { font-family:Georgia,serif; font-size:24px; color:#D4AF37; margin-bottom:8px; }
              .header p { color:rgba(255,255,255,.75); font-size:13px; margin:0; }
              .body { padding:40px; text-align:center; }
              .icon { font-size:48px; margin-bottom:16px; }
              h2 { color:#1F2937; font-family:Georgia,serif; margin-bottom:12px; }
              p { color:#4B5563; line-height:1.7; font-size:14px; }
              .footer { background:#F3F4F6; padding:16px 40px; text-align:center; font-size:12px; color:#9CA3AF; }
            </style>
            </head>
            <body>
            <div class="wrapper">
              <div class="header">
                <div class="logo">Main D'or Services</div>
                <p>Excellence & Propreté</p>
              </div>
              <div class="body">
                <div class="icon">✅</div>
                <h2>Votre demande a bien été reçue !</h2>
                <p>Bonjour <strong>%s</strong>,<br><br>
                   Nous avons bien reçu votre demande de devis et notre équipe vous contactera
                   dans les <strong>24 heures</strong> pour discuter de votre projet.<br><br>
                   En attendant, n'hésitez pas à nous appeler au <strong>+32 000 000 000</strong>.
                </p>
              </div>
              <div class="footer">© Main D'or Services — Bruxelles, Belgique</div>
            </div>
            </body>
            </html>
            """.formatted(req.getFullName());
    }
}
