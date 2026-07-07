package com.hexaware.lms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hexaware.lms.entity.BorrowRecord;

public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Integer>{

}
