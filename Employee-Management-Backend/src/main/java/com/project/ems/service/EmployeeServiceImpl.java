package com.project.ems.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.ems.dto.EmployeeRequestDto;
import com.project.ems.dto.EmployeeResponseDto;
import com.project.ems.dto.EmployeeResponseUpdateDto;
import com.project.ems.entity.Employee;
import com.project.ems.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {
	
	@Autowired
	private EmployeeRepository repository;
	
	@Override
	public EmployeeResponseDto createEmployee(EmployeeRequestDto dto) {
		Employee employee = new Employee();
		employee.setEmpCode(dto.getEmpCode());
		employee.setFirstName(dto.getFirstName());
		employee.setLastName(dto.getLastName());
		employee.setEmail(dto.getEmail());
		employee.setDepartment(dto.getDepartment());
		employee.setUsername(dto.getUsername());
		employee.setPassword(dto.getPassword());
		employee.setSalary(dto.getSalary());
		
		Employee saved = repository.save(employee);
		return mapToResponseDto(saved);
	}

	@Override
	public EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto dto) {
		Employee employee = repository.findById(id)
				.orElseThrow(() -> new RuntimeException("Employee not found with id " + id));
		
		employee.setEmpCode(dto.getEmpCode());
		employee.setFirstName(dto.getFirstName());
		employee.setLastName(dto.getLastName());
		employee.setEmail(dto.getEmail());
		employee.setDepartment(dto.getDepartment());
		employee.setUsername(dto.getUsername());
		employee.setPassword(dto.getPassword());
		employee.setSalary(dto.getSalary());
		
		Employee updated = repository.save(employee);
		return mapToResponseDto(updated);
	}

	@Override
	public List<EmployeeResponseDto> getAllEmployee() {
		List<Employee> employees = repository.findAll();
		List<EmployeeResponseDto> responseList = new ArrayList<>();
		
		for (Employee emp : employees) {
			responseList.add(mapToResponseDto(emp));
		}
		return responseList;
	}

	@Override
	public EmployeeResponseUpdateDto getEmployeeById(Long id) {
		Employee employee = repository.findById(id)
				.orElseThrow(() -> new RuntimeException("Employee Not Found with id " + id));
		return mapToResponseUpdatedDto(employee);
	}

	@Override
	public void deleteEmployee(Long id) {
		// TODO Auto-generated method stub
		repository.deleteById(id);
	}
	// Map only limited fields for general response
	private EmployeeResponseDto mapToResponseDto(Employee e) {
		return new EmployeeResponseDto(
				e.getId(),
				e.getEmpCode(),
				e.getFirstName(),
				e.getLastName(),
				e.getEmail(),
				e.getDepartment()
		);
	}
	
	// Map all fields for detailed response
	private EmployeeResponseUpdateDto mapToResponseUpdatedDto(Employee e) {
		return new EmployeeResponseUpdateDto(
				e.getId(),
				e.getEmpCode(),
				e.getFirstName(),
				e.getLastName(),
				e.getEmail(),
				e.getDepartment(),
				e.getUsername(),
				e.getPassword(),
				e.getSalary()
		);
	}
}
