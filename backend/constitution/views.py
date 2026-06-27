import os

from django.http import FileResponse, Http404, JsonResponse
from django.views.decorators.http import require_GET
from rest_framework import viewsets

from .models import Article
from .serializers import ArticleSerializer

class ArticleViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Article.objects.all()
    serializer_class = ArticleSerializer


# Directory holding the legal-code PDFs (constitution/pdfs/...).
PDF_ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdfs')

# Catalogue of available legal codes. Folder/filename map to the files on disk
# (some folders use Arabic names); slug is the stable id used in URLs.
LEGAL_DOCUMENTS = [
    {
        'slug': 'civil-code',
        'title_fr': 'Code Civil',
        'title_ar': 'القانون المدني',
        'category': 'Civil',
        'folder': 'civilecode',
        'filename': 'ALG_Codecivil2007_AR.pdf',
    },
    {
        'slug': 'family-code',
        'title_fr': 'Code de la Famille',
        'title_ar': 'قانون الأسرة',
        'category': 'Family',
        'folder': 'famillycode',
        'filename': 'Algeriecode_famille.pdf',
    },
    {
        'slug': 'penal-code',
        'title_fr': 'Code Pénal',
        'title_ar': 'قانون العقوبات',
        'category': 'Penal',
        'folder': 'penalcode',
        'filename': 'DZ_Code_Penal.pdf',
    },
    {
        'slug': 'commercial-code',
        'title_fr': 'Code de Commerce',
        'title_ar': 'القانون التجاري',
        'category': 'Commercial',
        'folder': 'القانون التجاري',
        'filename': 'ACom.pdf',
    },
    {
        'slug': 'civil-procedure',
        'title_fr': 'Code de Procédure Civile et Administrative',
        'title_ar': 'قانون الإجراءات المدنية والإدارية',
        'category': 'Civil',
        'folder': 'قانون الإجراءات المدنية والإدارية',
        'filename': '472_08-09-18-1429-25-2008.pdf',
    },
    {
        'slug': 'penal-procedure',
        'title_fr': 'Code de Procédure Pénale',
        'title_ar': 'قانون الإجراءات الجزائية',
        'category': 'Penal',
        'folder': 'قانون الاجرائات الجزائية',
        'filename': '_.pdf',
    },
    {
        'slug': 'nationality-code',
        'title_fr': 'Code de la Nationalité',
        'title_ar': 'قانون الجنسية',
        'category': 'Civil',
        'folder': 'قانون الجنسية',
        'filename': 'قانون-الجنسية.pdf',
    },
]

_DOCS_BY_SLUG = {doc['slug']: doc for doc in LEGAL_DOCUMENTS}


@require_GET
def document_list(request):
    """List the available legal-code PDFs with the URL to open each one."""
    data = [
        {
            'slug': doc['slug'],
            'title_fr': doc['title_fr'],
            'title_ar': doc['title_ar'],
            'category': doc['category'],
            'pdf_url': f"/api/constitution/documents/{doc['slug']}/pdf/",
        }
        for doc in LEGAL_DOCUMENTS
    ]
    return JsonResponse(data, safe=False)


@require_GET
def document_pdf(request, slug):
    """Stream a single legal-code PDF for inline viewing in the browser."""
    doc = _DOCS_BY_SLUG.get(slug)
    if not doc:
        raise Http404('Unknown document')

    path = os.path.join(PDF_ROOT, doc['folder'], doc['filename'])
    if not os.path.exists(path):
        raise Http404('PDF file not found')

    response = FileResponse(open(path, 'rb'), content_type='application/pdf')
    # inline => the browser displays it instead of forcing a download.
    response['Content-Disposition'] = f'inline; filename="{doc["slug"]}.pdf"'
    return response
