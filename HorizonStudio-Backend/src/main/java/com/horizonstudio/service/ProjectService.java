package com.horizonstudio.service;

import com.horizonstudio.dto.ProjectDTO;
import com.horizonstudio.exception.ResourceNotFoundException;
import com.horizonstudio.model.Project;
import com.horizonstudio.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final CloudinaryService cloudinaryService;

    public ProjectService(ProjectRepository projectRepository, CloudinaryService cloudinaryService) {
        this.projectRepository = projectRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public List<Project> getAll() {
        return projectRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Project> getByCategory(String category) {
        return projectRepository.findByCategory(category);
    }

    public Project getById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
    }

    @Transactional
    public Project create(ProjectDTO dto) {
        Project project = mapToEntity(dto, new Project());
        return projectRepository.save(project);
    }

    @Transactional
    public Project update(Long id, ProjectDTO dto) {
        Project existing = getById(id);
        Project updated = mapToEntity(dto, existing);
        return projectRepository.save(updated);
    }

    @Transactional
    public Project addProjectImage(Long id, String imageUrl) {
        Project project = getById(id);
        if (imageUrl != null && !imageUrl.isBlank()) {
            String trimmedUrl = imageUrl.trim();
            if (project.getImageUrl() == null || project.getImageUrl().isBlank()) {
                project.setImageUrl(trimmedUrl);
            }
            if (project.getImages() == null) {
                project.setImages(new java.util.ArrayList<>());
            }
            if (!project.getImages().contains(trimmedUrl)) {
                project.getImages().add(trimmedUrl);
            }
            return projectRepository.save(project);
        }
        return project;
    }

    @Transactional
    public void delete(Long id) {
        Project project = getById(id);
        projectRepository.delete(project);
    }

    private Project mapToEntity(ProjectDTO dto, Project project) {
        project.setName(dto.getName());
        project.setClient(dto.getClient());
        project.setCategory(dto.getCategory());
        project.setLocation(dto.getLocation());
        project.setArea(dto.getArea());
        project.setDescription(dto.getDescription());
        project.setStatus(dto.getStatus());
        
        String img = dto.getImageUrl();
        if ((img == null || img.isBlank()) && dto.getImages() != null && !dto.getImages().isEmpty()) {
            img = dto.getImages().get(0);
        }
        project.setImageUrl(img != null && !img.isBlank() ? img.trim() : null);
        if (dto.getImages() != null) {
            if (project.getImages() == null) {
                project.setImages(new java.util.ArrayList<>(dto.getImages()));
            } else {
                project.getImages().clear();
                project.getImages().addAll(dto.getImages());
            }
        }
        return project;
    }
}
