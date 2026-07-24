package com.hrms.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.hrms.dtos.request.AttendanceRequestDTO;
import com.hrms.dtos.response.AttendanceResponseDTO;
import com.hrms.services.AttendanceService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    public ResponseEntity<AttendanceResponseDTO> addAttendance(
            @Valid @RequestBody
            AttendanceRequestDTO attendanceRequestDTO) {

        AttendanceResponseDTO response =
                attendanceService.addAttendance(
                        attendanceRequestDTO);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }
    
    @GetMapping("/{attendanceId}")
    public ResponseEntity<AttendanceResponseDTO> getAttendanceById(
            @PathVariable Long attendanceId) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceById(attendanceId));
    }
    
    @GetMapping("/employee/{employeeId}/monthly")
    public ResponseEntity<List<AttendanceResponseDTO>> getMonthlyAttendance(
            @PathVariable Long employeeId,
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                attendanceService.getMonthlyAttendance(
                        employeeId,
                        month,
                        year));
    }
}
