package com.api.teste.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.api.teste.core.User;
import com.api.teste.dto.UserDTO;

@Service
public class UserService {

	private List<User> users = new ArrayList<>();
	private int id = 0;
	
	public void createUser(UserDTO data) {
		User newUser = new User();
		newUser.setId(id++);
		newUser.setName(data.name());
		newUser.setDocument(data.document());
		
		users.add(newUser);
	}
	
	public void addUser(User user) {
		users.add(user);
	}
	public void removeUser(int id) {
		users.remove(id);
	}
	
	public List<User> getUsers() {
		return users;
	}
	
	
	
}
