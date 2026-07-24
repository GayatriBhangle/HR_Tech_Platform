package com.hrms.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hrms.dtos.request.DepartmentRequestDTO;
import com.hrms.dtos.response.DepartmentEmployeeCountResponseDTO;
import com.hrms.dtos.response.DepartmentResponseDTO;
import com.hrms.dtos.response.EmployeeResponseDTO;
import com.hrms.services.DepartmentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/departments")
public class DepartmentController {
	
	private final DepartmentService departmentService;
	
	@GetMapping
	public ResponseEntity<List<DepartmentResponseDTO>> getAllDepartments() {

	    return ResponseEntity.ok(
	            departmentService.getAllDepartments());
	}
	
	@GetMapping("/{departmentId}")
	public ResponseEntity<DepartmentResponseDTO> getDepartmentById(
	        @PathVariable Long departmentId) {

	    return ResponseEntity.ok(
	            departmentService.getDepartmentById(departmentId));
	}
	
	@PostMapping
	public ResponseEntity<DepartmentResponseDTO> addDepartment(
	        @Valid @RequestBody DepartmentRequestDTO departmentRequestDTO) {

	    DepartmentResponseDTO response =
	            departmentService.addDepartment(departmentRequestDTO);

	    return new ResponseEntity<>(response, HttpStatus.CREATED);
	}
	
	@PutMapping("/{departmentId}")
	public ResponseEntity<DepartmentResponseDTO> updateDepartment(
	        @PathVariable Long departmentId,
	        @Valid @RequestBody DepartmentRequestDTO departmentRequestDTO) {

	    return ResponseEntity.ok(
	            departmentService.updateDepartment(
	                    departmentId,
	                    departmentRequestDTO));
	}
	
	@DeleteMapping("/{departmentId}")
	public ResponseEntity<String> deleteDepartment(
	        @PathVariable Long departmentId) {

	    departmentService.deleteDepartment(departmentId);

	    return ResponseEntity.ok("Department deleted successfully.");
	}
	
	@GetMapping("/searchDeptName")
	public ResponseEntity<List<DepartmentResponseDTO>> searchDepartment(
	        @RequestParam String name) {

	    return ResponseEntity.ok(
	            departmentService.searchDepartment(name));
	}
	
	@GetMapping("/{departmentId}/employees")
	public ResponseEntity<List<EmployeeResponseDTO>>
	        getEmployeesByDepartment(
	                @PathVariable Long departmentId) {

	    return ResponseEntity.ok(
	            departmentService.getEmployeesByDepartment(departmentId));
	}
	
	@GetMapping("/{departmentId}/employee-count")
	public ResponseEntity<DepartmentEmployeeCountResponseDTO> getEmployeeCountByDepartment(
	        @PathVariable Long departmentId) {

	    return ResponseEntity.ok(
	            departmentService.getEmployeeCountByDepartment(departmentId));
	}
}
