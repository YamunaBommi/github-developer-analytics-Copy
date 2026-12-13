package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://127.0.0.1:5500")
@RestController
public class GitHubController {

    private final GitHubService githubService;

    public GitHubController(GitHubService githubService) {
        this.githubService = githubService;
    }
    @GetMapping("/api/github/{username}")
    public String getUser(@PathVariable String username) {

        return githubService.getUser(username);
    }

    @GetMapping("/api/github/{username}/repos")
    public String getRepositories(@PathVariable String username) {

        return githubService.getRepositories(username);
    }
}