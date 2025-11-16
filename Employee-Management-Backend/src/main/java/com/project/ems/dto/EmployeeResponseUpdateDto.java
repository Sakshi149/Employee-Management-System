package com.project.ems.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeResponseUpdateDto {
	
	private Long id;
	private String empCode;
	private String firstName;
	private String lastName;
	private String email;
	private String department;
	private String username;
	private String password;
	private Double salary;
}
