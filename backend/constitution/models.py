from django.db import models

class Article(models.Model):
    CODE_CHOICES = (
        ('Constitution', 'Constitution'),
        ('Family_Code', 'Family Code'),
        ('Civil_Code', 'Civil Code'),
        ('Commercial_Code', 'Commercial Code'),
        ('Penal_Code', 'Penal Code'),
        ('Criminal_Procedure', 'Criminal Procedure'),
        ('Civil_Procedure', 'Civil Procedure'),
        ('Labour_Code', 'Labour Code'),
    )
    code_name = models.CharField(max_length=50, choices=CODE_CHOICES)
    article_number = models.CharField(max_length=20)
    text_content = models.TextField()
    source_pdf_reference = models.CharField(max_length=255, help_text="e.g. constitution/pdfs/Constitution/file.pdf", blank=True)

    def __str__(self):
        return f"{self.get_code_name_display()} - Article {self.article_number}"
