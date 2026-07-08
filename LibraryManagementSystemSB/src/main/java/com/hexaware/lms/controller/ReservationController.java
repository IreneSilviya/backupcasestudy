package com.hexaware.lms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.Reservation;
import com.hexaware.lms.service.ILibraryService;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/reservations")
public class ReservationController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<Reservation> reserveBook(
            @Valid @RequestBody Reservation reservation) {

        Reservation savedReservation =
                libraryService.reserveBook(reservation);

        return ResponseEntity.status(HttpStatus.CREATED)
                             .body(savedReservation);
    }

}