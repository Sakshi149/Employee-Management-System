package com.project.ems.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.ems.dto.EmployeeRequestDto;
import com.project.ems.dto.EmployeeResponseDto;
import com.project.ems.dto.EmployeeResponseUpdateDto;
import com.project.ems.service.EmployeeService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
	
	@Autowired
	private EmployeeService service;
	
	@PostMapping("create-employee")
	public EmployeeResponseDto create(@RequestBody EmployeeRequestDto dto) {
		return service.createEmployee(dto);
	}
	
	@PutMapping("/{id}")
	public EmployeeResponseDto update(@PathVariable Long id, @RequestBody EmployeeRequestDto dto) {
		return service.updateEmployee(id, dto);
	}
	
	@GetMapping("view-all-employee")
	public List<EmployeeResponseDto> getAll(){
		return service.getAllEmployee();
	}
		
	@GetMapping("/{id}")
	public EmployeeResponseUpdateDto getById(@PathVariable Long id) {
		return service.getEmployeeById(id);
	}
	
	@DeleteMapping("/{id}")
	public String delete(@PathVariable Long id) {
		service.deleteEmployee(id);
		return "Employee Deleted Successfully!";
	}
}