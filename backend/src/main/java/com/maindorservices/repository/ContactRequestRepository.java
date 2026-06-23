package com.maindorservices.repository;

import com.maindorservices.model.ContactRequest;
import com.maindorservices.model.ContactRequest.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContactRequestRepository extends JpaRepository<ContactRequest, Long> {
    List<ContactRequest> findByStatusOrderByCreatedAtDesc(RequestStatus status);
    List<ContactRequest> findAllByOrderByCreatedAtDesc();
}
