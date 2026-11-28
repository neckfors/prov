import javax.inject.Inject

plugins {
    id("com.android.application")
}

// The app shows the web page itself, so the questions only exist in one place.
val page: File = File(rootDir.parentFile, "mat-motion-och-manniska/index.html")

android {
    namespace = "com.neckfors.matmotion"
    compileSdk {
        version = release(37)
    }

    defaultConfig {
        applicationId = "com.neckfors.matmotion"
        minSdk = 26
        targetSdk = 37
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            // Installed from GitHub, not a store: the PC's debug key. Every release must be signed
            // with the same key, or it cannot be installed over the previous one.
            signingConfig = signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
}

abstract class WebAssets @Inject constructor(private val files: FileSystemOperations) : DefaultTask() {
    @get:InputFile
    abstract val source: RegularFileProperty

    @get:OutputDirectory
    abstract val output: DirectoryProperty

    @TaskAction
    fun copy() {
        files.sync {
            from(source)
            into(output)
        }
    }
}

val webAssets = tasks.register<WebAssets>("webAssets") {
    source.set(page)
}

androidComponents {
    onVariants { it.sources.assets?.addGeneratedSourceDirectory(webAssets, WebAssets::output) }
}
