package com.hrms.services;

import java.time.LocalDate;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.hrms.dtos.request.AttendanceRequestDTO;
import com.hrms.dtos.response.AttendanceResponseDTO;
import com.hrms.entities.Attendance;
import com.hrms.entities.Employee;
import com.hrms.exceptions.ResourceNotFoundException;
import com.hrms.repositories.AttendanceRepository;
import com.hrms.repositories.EmployeeRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService{

	private final AttendanceRepository attendanceRepository;
	private final EmployeeRepository employeeRepository;
	private final ModelMapper modelMapper;
	
	/*
	 * 
	 * Helper method entity - response dto
	*/
	
	private AttendanceResponseDTO mapToResponseDto(Attendance attendance) {

	    AttendanceResponseDTO dto =
	            modelMapper.map(attendance, AttendanceResponseDTO.class);

	    dto.setEmployeeId(attendance.getEmployee().getId());

	    dto.setEmployeeName(
	            attendance.getEmployee().getFirstName()
	            + " "
	            + attendance.getEmployee().getLastName());

	    return dto;
	}
	
	/*
	 * 
	 * Helper method response dto - entity
	*/
	private Attendance mapToEntity(
	        AttendanceRequestDTO attendanceRequestDTO) {

	    return modelMapper.map(
	            attendanceRequestDTO,
	            Attendance.class);
	}
	
	/*
	 *    ADD ATTENDANCE
	 */
	@Override
	public AttendanceResponseDTO addAttendance(
	        AttendanceRequestDTO attendanceRequestDTO) {

	    // Fetch Employee
	    Employee employee = employeeRepository.findById(
	            attendanceRequestDTO.getEmployeeId())
	            .orElseThrow(() ->
	                    new ResourceNotFoundException(
	                            "Employee with id "
	                            + attendanceRequestDTO.getEmployeeId()
	                            + " not found"));

	    // Prevent duplicate attendance
	    if (attendanceRepository.existsByEmployeeIdAndAttendanceDate(
	            attendanceRequestDTO.getEmployeeId(),
	            attendanceRequestDTO.getAttendanceDate())) {

	        throw new IllegalStateException(
	                "Attendance already marked for this employee on "
	                        + attendanceRequestDTO.getAttendanceDate());
	    }

	    // Convert DTO to Entity
	    Attendance attendance = mapToEntity(attendanceRequestDTO);

	    // Set Employee
	    attendance.setEmployee(employee);

	    // Save
	    Attendance savedAttendance =
	            attendanceRepository.save(attendance);

	    return mapToResponseDto(savedAttendance);
	}
	
	/*
	 *    GET ATTENDANCE BY ID
	 */
	@Override
	public AttendanceResponseDTO getAttendanceById(Long attendanceId) {

	    Attendance attendance = attendanceRepository.findById(attendanceId)
	            .orElseThrow(() -> new ResourceNotFoundException(
	                    "Attendance with id " + attendanceId + " not found"));

	    return mapToResponseDto(attendance);
	}
	
	/*
	 * 
	 * MONTHLY ATTENDANCE OF EMPLOYEE USING ID
	*/
	
	@Override
	public List<AttendanceResponseDTO> getMonthlyAttendance(
	        Long employeeId,
	        int month,
	        int year) {

	    Employee employee = employeeRepository.findById(employeeId)
	            .orElseThrow(() ->
	                    new ResourceNotFoundException(
	                            "Employee with id " + employeeId + " not found"));

	    LocalDate startDate = LocalDate.of(year, month, 1);
	    LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

	    List<Attendance> attendanceList =
	            attendanceRepository.findByEmployeeIdAndAttendanceDateBetween(
	                    employeeId,
	                    startDate,
	                    endDate);

	    if (attendanceList.isEmpty()) {
	        throw new ResourceNotFoundException(
	                "No attendance found for " + employee.getFirstName()
	                + " in " + month + "/" + year);
	    }

	    return attendanceList.stream()
	            .map(this::mapToResponseDto)
	            .toList();
	}
	
}
