from django.urls import path
from . import views

urlpatterns = [
    path('portfolio/', views.portfolio_data, name='portfolio-data'),
    path('personal/', views.personal_info, name='personal-info'),
    path('experience/', views.experience_list, name='experience-list'),
    path('projects/', views.projects_list, name='projects-list'),
    path('skills/', views.skills_list, name='skills-list'),
    path('education/', views.education_list, name='education-list'),
    path('contact/', views.contact_submit, name='contact-submit'),
]
