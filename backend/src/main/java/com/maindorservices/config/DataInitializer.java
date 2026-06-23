package com.maindorservices.config;

import com.maindorservices.model.AdminUser;
import com.maindorservices.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (adminUserRepository.findByUsername("admin").isEmpty()) {
            AdminUser admin = AdminUser.builder()
                    .username("admin")
                    .passwordHash(passwordEncoder.encode("Admin2024!"))
                    .role("ADMIN")
                    .build();
            adminUserRepository.save(admin);
            log.info("Compte admin créé : admin / Admin2024!");
        } else {
            // Reset le mot de passe à chaque démarrage pour garantir la cohérence
            adminUserRepository.findByUsername("admin").ifPresent(admin -> {
                admin.setPasswordHash(passwordEncoder.encode("Admin2024!"));
                adminUserRepository.save(admin);
                log.info("Mot de passe admin réinitialisé : admin / Admin2024!");
            });
        }
    }
}
