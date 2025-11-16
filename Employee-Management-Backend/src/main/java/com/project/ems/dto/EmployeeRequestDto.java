package com.project.ems.dto;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeRequestDto {
	private String empCode;
	private String firstName;
	private String lastName;
	private String email;
	private String department;
	private String username;
	private String password;
	private Double salary;
}