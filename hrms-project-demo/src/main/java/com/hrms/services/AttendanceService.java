package com.hrms.services;

import java.util.List;

import com.hrms.dtos.request.AttendanceRequestDTO;
import com.hrms.dtos.response.AttendanceResponseDTO;


public interface AttendanceService{

	AttendanceResponseDTO addAttendance(
	        AttendanceRequestDTO attendanceRequestDTO);
	
	AttendanceResponseDTO getAttendanceById(Long attendanceId);
	
	List<AttendanceResponseDTO> getMonthlyAttendance(
	        Long employeeId,
	        int month,
	        int year);
}
