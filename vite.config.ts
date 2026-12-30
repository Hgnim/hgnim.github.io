import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import renderMode from "./src/ts/env/renderMode.node.ts";
import {isDev, isProd, mode} from "./src/ts/env/packMode.node.ts";
import fs from 'fs';
import {createHtmlPlugin} from "vite-plugin-html";

const distPath=path.resolve(__dirname, 'dist');

// https://vite.dev/config/
export default defineConfig(({}) => {
    console.log(`当前模式：${mode}\nisDev: ${isDev}\nisProd: ${isProd}`);
    console.log(`当前渲染模式：${renderMode}`);

    return {
        plugins: [
            vue(),
            createHtmlPlugin({
                minify: true,
            }),
        ],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
            }
        },
        base: '/',//确保构建出的html中的引用是绝对路径，以避免出现"./"开头的相对路径引用
        build: {
            outDir: 'dist',
        },
        css: {
            preprocessorOptions: {
                scss: {
                    //静默警告，避免bootstrap报一大堆警告
                    quietDeps: true,//静默所有依赖警告
                    silenceDeprecations: [
                        'import',//静默@import的警告
                        'color-functions',//静默red()/blue()的警告
                        'global-builtin',//静默mix()等函数的警告
                        'if-function',//静默if()的警告
                    ]
                }
            },
        },
        ssgOptions: renderMode == 'ssg' ? {
            onFinished() {
                {
                    const targetPath = path.join(distPath, '.vite');
                    if (fs.existsSync(targetPath)) {
                        fs.rmSync(targetPath, {recursive: true, force: true});
                        console.log(`[vite.config.ts] 已删除${targetPath}`);
                    }
                }
            }
        } : {},
    }
})