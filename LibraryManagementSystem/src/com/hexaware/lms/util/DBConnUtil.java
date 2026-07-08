package com.hexaware.lms.util;
import java.sql.Connection;
import java.sql.DriverManager;

public class DBConnUtil {
	
	private static Connection conn;
	
	public static Connection getConnection() {
		
		try {
			if(conn == null || conn.isClosed()) {
				conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/library_management", "root", "Ireneaq25!");
				System.out.println("Database Connected Successfully");
			}
		} 
		catch(Exception e) {
			e.printStackTrace();
		}
		return conn;
	}
}