package com.hexaware.lms.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.hexaware.lms.entity.Reservation;

public interface ReservationRepository extends JpaRepository<Reservation, Integer>{

}
