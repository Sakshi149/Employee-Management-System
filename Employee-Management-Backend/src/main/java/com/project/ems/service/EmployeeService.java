package com.project.ems.service;

import java.util.List;

import com.project.ems.dto.EmployeeRequestDto;
import com.project.ems.dto.EmployeeResponseDto;
import com.project.ems.dto.EmployeeResponseUpdateDto;

public interface EmployeeService {
	EmployeeResponseDto createEmployee(EmployeeRequestDto dto);
	EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto dto);
	List<EmployeeResponseDto> getAllEmployee();
	EmployeeResponseUpdateDto getEmployeeById(Long id);
	void deleteEmployee(Long id);
}