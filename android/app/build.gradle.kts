import javax.inject.Inject

plugins {
    id("com.android.application")
}

// One app per test. Each app shows the web page itself, so the questions only exist in one place.
val pages = mapOf("matmotion" to "mat-motion-och-manniska", "viking" to "vikingatiden", "ravaror" to "ravaror-och-hallbar-design")

android {
    namespace = "com.neckfors.matmotion"
    compileSdk {
        version = release(37)
    }

    defaultConfig {
        minSdk = 26
        targetSdk = 37
        versionCode = 1
        versionName = "1.0"
    }

    flavorDimensions += "test"
    productFlavors {
        create("matmotion") {
            dimension = "test"
            applicationId = "com.neckfors.matmotion"
        }
        create("ravaror") {
            dimension = "test"
            applicationId = "com.neckfors.ravaror"
        }
        create("viking") {
            dimension = "test"
            applicationId = "com.neckfors.vikingatiden"
        }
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

androidComponents {
    onVariants { variant ->
        val flavor = variant.flavorName!!
        val webAssets = tasks.register<WebAssets>("${variant.name}WebAssets") {
            source.set(File(rootDir.parentFile, "${pages.getValue(flavor)}/index.html"))
        }
        variant.sources.assets?.addGeneratedSourceDirectory(webAssets, WebAssets::output)
    }
}
