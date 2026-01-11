package com.api.teste.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.api.teste.core.User;
import com.api.teste.dto.UserDTO;
import com.api.teste.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {
	
	@Autowired
	private UserService userService;
	
	@PostMapping
	public ResponseEntity<String> createUser(@RequestBody UserDTO data) {
		
		userService.createUser(data);
		
		return new ResponseEntity<>("", HttpStatus.CREATED);
	}
	
	@GetMapping
	public ResponseEntity<List<User>> getUsers() {
		List<User> users = userService.getUsers();
		
		return new ResponseEntity<>(users, HttpStatus.OK);
	}
	
}
