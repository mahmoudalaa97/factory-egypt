# 📂 API Documentation File Locations

## Generated Files

All API documentation files are located in:
```
/Users/java/Documents/factory_egypt/apps/docs/
```

### File Tree

```
factory_egypt/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   └── main.ts (Swagger configuration)
│   │   ├── scripts/
│   │   │   └── generate-swagger.ts (Generation script)
│   │   └── package.json (Added swagger scripts)
│   │
│   └── docs/ ⭐ DOCUMENTATION FOLDER
│       ├── openapi.json          (OpenAPI 3.0 JSON)
│       ├── openapi.yaml          (OpenAPI 3.0 YAML)
│       ├── postman-collection.json (Postman Collection)
│       ├── README.md             (Complete API documentation)
│       ├── POSTMAN-IMPORT-GUIDE.md (Step-by-step Postman guide)
│       └── FILE-LOCATIONS.md     (This file)
│
├── SWAGGER-POSTMAN-COMPLETE.md   (Implementation summary)
└── AUTH-API-FIXES-COMPLETE.md    (Previous fixes summary)
```

---

## 📄 File Descriptions

### 1. `openapi.json` (50 KB)
**Format**: OpenAPI 3.0 JSON  
**Use**: Import into Swagger UI, API client generators, documentation tools  
**Path**: `/Users/java/Documents/factory_egypt/apps/docs/openapi.json`

**Import into:**
- Swagger UI
- Swagger Editor
- Postman
- Insomnia
- API client generators (OpenAPI Generator, Swagger Codegen)

### 2. `openapi.yaml` (40 KB)
**Format**: OpenAPI 3.0 YAML  
**Use**: Human-readable format, version control, manual editing  
**Path**: `/Users/java/Documents/factory_egypt/apps/docs/openapi.yaml`

**Import into:**
- Swagger Editor (https://editor.swagger.io)
- Documentation hosting platforms
- Version control systems (Git)

### 3. `postman-collection.json` (30 KB)
**Format**: Postman Collection v2.1  
**Use**: Import into Postman for API testing  
**Path**: `/Users/java/Documents/factory_egypt/apps/docs/postman-collection.json`

**Import into:**
- Postman Desktop App
- Postman Web App
- Newman (CLI runner)

### 4. `README.md` (20 KB)
**Format**: Markdown  
**Use**: Complete API documentation and usage guide  
**Path**: `/Users/java/Documents/factory_egypt/apps/docs/README.md`

**Contains:**
- API overview
- Authentication guide
- Endpoint reference
- Usage examples
- Troubleshooting

### 5. `POSTMAN-IMPORT-GUIDE.md` (15 KB)
**Format**: Markdown  
**Use**: Step-by-step guide for importing into Postman  
**Path**: `/Users/java/Documents/factory_egypt/apps/docs/POSTMAN-IMPORT-GUIDE.md`

**Contains:**
- Quick start (5 minutes)
- Visual workflows
- Common use cases
- Tips and best practices

---

## 🚀 Quick Access

### For Postman Users
```bash
# File to import:
/Users/java/Documents/factory_egypt/apps/docs/postman-collection.json

# Guide to follow:
/Users/java/Documents/factory_egypt/apps/docs/POSTMAN-IMPORT-GUIDE.md
```

### For Swagger UI Users
```bash
# Start API server:
cd /Users/java/Documents/factory_egypt/apps/api
pnpm dev

# Access in browser:
http://localhost:3001/api
```

### For API Client Generation
```bash
# Use this file:
/Users/java/Documents/factory_egypt/apps/docs/openapi.json

# Example with OpenAPI Generator:
openapi-generator-cli generate \
  -i /Users/java/Documents/factory_egypt/apps/docs/openapi.json \
  -g typescript-axios \
  -o ./generated-client
```

---

## 🔄 Regenerating Files

### Command
```bash
cd /Users/java/Documents/factory_egypt/apps/api
pnpm swagger
```

### What Gets Updated
- ✅ `openapi.json`
- ✅ `openapi.yaml`
- ✅ `postman-collection.json`

### When to Regenerate
- After adding new endpoints
- After modifying request/response schemas
- After updating API descriptions
- Before sharing with team
- Before deployment

---

## 📋 Import Instructions

### Postman

1. **Open Postman**
2. **Click "Import"** (top left)
3. **Select file:**
   ```
   /Users/java/Documents/factory_egypt/apps/docs/postman-collection.json
   ```
4. **Click "Import"**
5. **Done!** Collection appears in sidebar

### Insomnia

1. **Open Insomnia**
2. **Click "Create" → "Import From"**
3. **Select "File"**
4. **Choose:**
   ```
   /Users/java/Documents/factory_egypt/apps/docs/openapi.json
   ```
5. **Click "Import"**

### Swagger Editor

1. **Go to:** https://editor.swagger.io
2. **Click "File" → "Import file"**
3. **Select:**
   ```
   /Users/java/Documents/factory_egypt/apps/docs/openapi.yaml
   ```
4. **View and edit** in browser

---

## 🔗 Related Files

### Configuration Files
```
/Users/java/Documents/factory_egypt/apps/api/src/main.ts
- Swagger configuration
- Server setup
- Auto-export on startup

/Users/java/Documents/factory_egypt/apps/api/scripts/generate-swagger.ts
- Generation script
- Converts OpenAPI to Postman
- Creates all 3 formats

/Users/java/Documents/factory_egypt/apps/api/package.json
- Added "swagger" script
- Added "swagger:watch" script
- Added js-yaml dependency
```

### Documentation Files
```
/Users/java/Documents/factory_egypt/SWAGGER-POSTMAN-COMPLETE.md
- Implementation summary
- Feature overview
- Usage examples

/Users/java/Documents/factory_egypt/AUTH-API-FIXES-COMPLETE.md
- Previous authentication fixes
- API endpoint corrections
- Testing results
```

---

## 📊 File Sizes

| File | Size | Format |
|------|------|--------|
| openapi.json | ~50 KB | JSON |
| openapi.yaml | ~40 KB | YAML |
| postman-collection.json | ~30 KB | JSON |
| README.md | ~20 KB | Markdown |
| POSTMAN-IMPORT-GUIDE.md | ~15 KB | Markdown |
| **Total** | **~155 KB** | - |

---

## 🎯 Usage Recommendations

### For Development
- **Use**: Swagger UI at http://localhost:3001/api
- **Why**: Interactive testing, real-time updates

### For Testing
- **Use**: Postman with `postman-collection.json`
- **Why**: Save test cases, team collaboration

### For Documentation
- **Use**: `openapi.yaml` + Swagger Editor
- **Why**: Human-readable, easy to review

### For CI/CD
- **Use**: Newman with `postman-collection.json`
- **Why**: Automated testing, integration

### For Client Generation
- **Use**: `openapi.json` + OpenAPI Generator
- **Why**: Auto-generate typed clients

---

## ✅ Verification Checklist

- [x] All 5 files generated successfully
- [x] Files located in `/apps/docs/` directory
- [x] OpenAPI JSON is valid
- [x] OpenAPI YAML is valid
- [x] Postman collection is valid v2.1 format
- [x] README is comprehensive
- [x] Postman guide is detailed
- [x] Swagger UI accessible
- [x] Generation script works
- [x] Documentation complete

---

## 📞 Quick Links

- **Swagger UI**: http://localhost:3001/api (when server running)
- **API Docs**: `/apps/docs/README.md`
- **Postman Guide**: `/apps/docs/POSTMAN-IMPORT-GUIDE.md`
- **Implementation Summary**: `/SWAGGER-POSTMAN-COMPLETE.md`

---

**Last Updated**: January 10, 2026  
**Total Files**: 5 documentation files  
**Total Size**: ~155 KB  
**Status**: ✅ Complete and Ready to Use
