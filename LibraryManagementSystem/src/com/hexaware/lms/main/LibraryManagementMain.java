package com.hexaware.lms.main;

import com.hexaware.lms.dao.LibraryServiceImpl;

public class LibraryManagementMain {

    public static void main(String[] args) {

        LibraryServiceImpl service = new LibraryServiceImpl();

        System.out.println("Connection Established Successfully!");
        
        System.out.println(service.viewAllBooks());

    }

}