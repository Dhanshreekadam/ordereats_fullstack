package com.ordereats.backend.service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.ordereats.backend.entity.User;
import com.ordereats.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {
    private final PasswordEncoder passwordEncoder;

public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
}


    @Autowired
    private UserRepository userRepository;

  
    public User registerUser(User user) {
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    return userRepository.save(user);
}

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
public User login(String email, String password) {
    User user = userRepository.findByEmail(email).orElse(null);

    if (user == null) {
        return null;
    }

    if (passwordEncoder.matches(password, user.getPassword())) {
        return user;
    }

    return null;
}


    public User updateUser(Long id, User userDetails) {
        System.out.println("Attempting to update user ID: " + id);
        return userRepository.findById(id).map(user -> {
            if (userDetails.getEmail() != null && !userDetails.getEmail().equals(user.getEmail())) {
                if (userRepository.findByEmail(userDetails.getEmail()).isPresent()) {
                    throw new RuntimeException("Email already in use");
                }
                user.setEmail(userDetails.getEmail());
            }

            user.setName(userDetails.getName());
            // Email updated above
            user.setRole(userDetails.getRole());
            user.setPhone(userDetails.getPhone());
            if (userDetails.getActive() != null) {
                user.setActive(userDetails.getActive());
            }
            if (userDetails.getPassword() != null && !userDetails.getPassword().isEmpty()) {
                user.setPassword(passwordEncoder.encode(userDetails.getPassword()));

            }
            try {
                return userRepository.save(user);
            } catch (Exception e) {
                System.err.println("Error updating user: " + e.getMessage());
                e.printStackTrace();
                throw e;
            }
        }).orElse(null);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    public User toggleUserStatus(Long id) {
        return userRepository.findById(id).map(user -> {
            user.setActive(!Boolean.TRUE.equals(user.getActive()));
            return userRepository.save(user);
        }).orElse(null);
    }

}
