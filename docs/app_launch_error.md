-------------------------------------
Translated Report (Full Report Below)
-------------------------------------
Process:             Runner [59342]
Path:                /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Runner
Identifier:          nl.dnvgroep.veiligr
Version:             1.0.0 (11)
Code Type:           ARM-64 (Native)
Role:                Foreground
Parent Process:      launchd_sim [32148]
Coalition:           com.apple.CoreSimulator.SimDevice.C35F44BA-1D8E-43E7-BEE1-3F4114D3030E [5615]
Responsible Process: SimulatorTrampoline [1757]
User ID:             502

Date/Time:           2026-11-28 10:57:37.8642 +0600
Launch Time:         2026-11-28 10:57:34.3576 +0600
Hardware Model:      Mac16,10
OS Version:          macOS 27.2.1 (26B131)
Release Type:        User

Crash Reporter Key:  18193890-5C3D-549E-2955-E36B973D0A76
Incident Identifier: 3FC805A5-1D22-4DBA-98F0-94C46CFDE6AD

Sleep/Wake UUID:       27277947-28EC-4B91-9114-DF992EF1A2D7

Time Awake Since Boot: 180000 seconds

System Integrity Protection: enabled

Triggered by Thread: 0, Dispatch Queue: com.apple.main-thread

Exception Type:    EXC_BREAKPOINT (SIGTRAP)
Exception Codes:   0x0000000000000001, 0x00000001c47c6c48

Termination Reason:  Namespace SIGNAL, Code 5, Trace/BPT trap: 5
Terminating Process: exc handler [59342]


Kernel Triage:
VM - (arg = 0x3) mach_vm_allocate_kernel failed within call to vm_map_enter


Thread 0 Crashed::  Dispatch queue: com.apple.main-thread
0   UIKitCore                     	       0x1c47c6c48 ___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke + 712
1   libdispatch.dylib             	       0x1e673ffb8 _dispatch_client_callout + 12
2   libdispatch.dylib             	       0x1e6727fa0 _dispatch_once_callout + 28
3   UIKitCore                     	       0x1c47e896c -[UIApplication workspace:didCreateScene:withTransitionContext:completion:] + 320
4   UIKitCore                     	       0x1c4210b68 -[UIApplicationSceneClientAgent scene:didInitializeWithEvent:completion:] + 260
5   FrontBoardServices            	       0x1e2a4221c __95-[FBSScene _callOutQueue_didCreateWithTransitionContext:alternativeCreationCallout:completion:]_block_invoke + 304
6   FrontBoardServices            	       0x1e2a4271c -[FBSScene _callOutQueue_maybeCoalesceClientSettingsUpdates:] + 116
7   FrontBoardServices            	       0x1e2a4208c -[FBSScene _callOutQueue_didCreateWithTransitionContext:alternativeCreationCallout:completion:] + 392
8   FrontBoardServices            	       0x1e2aa699c __93-[FBSWorkspaceScenesClient _callOutQueue_sendDidCreateForScene:transitionContext:completion:]_block_invoke.282 + 216
9   FrontBoardServices            	       0x1e2a4f344 -[FBSWorkspace _calloutQueue_executeCalloutFromSource:withBlock:] + 160
10  FrontBoardServices            	       0x1e2a695f0 -[FBSWorkspaceScenesClient _callOutQueue_sendDidCreateForScene:transitionContext:completion:] + 392
11  FrontBoardServices            	       0x1e2a6ac38 __92-[FBSWorkspaceScenesClient createSceneWithIdentity:parameters:transitionContext:completion:]_block_invoke_2 + 204
12  FrontBoardServices            	       0x1e2a4f344 -[FBSWorkspace _calloutQueue_executeCalloutFromSource:withBlock:] + 160
13  libdispatch.dylib             	       0x1e673ffb8 _dispatch_client_callout + 12
14  libdispatch.dylib             	       0x1e672a60c _dispatch_block_invoke_direct + 376
15  BoardServices                 	       0x1d1840ad0 __BSSERVICEMAINRUNLOOPQUEUE_IS_CALLING_OUT_TO_A_BLOCK__ + 44
16  BoardServices                 	       0x1d183fb74 BSServiceMainRunLoopSourceHandler + 180
17  CoreFoundation                	       0x1c01e5c40 __CFRUNLOOP_IS_CALLING_OUT_TO_A_SOURCE0_PERFORM_FUNCTION__ + 24
18  CoreFoundation                	       0x1c01e5b88 __CFRunLoopDoSource0 + 168
19  CoreFoundation                	       0x1c01e5318 __CFRunLoopDoSources0 + 220
20  CoreFoundation                	       0x1c01e4520 __CFRunLoopRun + 760
21  CoreFoundation                	       0x1c01df4d4 _CFRunLoopRunSpecificWithOptions + 496
22  GraphicsServices              	       0x21d3c19ac GSEventRunModal + 116
23  UIKitCore                     	       0x1c543f4d4 UIApplicationMain + 124
24  UIKitCore                     	       0x1c52e8320 0x1c3af7000 + 25105184
25  Runner.debug.dylib            	       0x1045fff28 static UIApplicationDelegate.main() + 128
26  Runner.debug.dylib            	       0x1045ffe98 static AppDelegate.$main() + 44
27  Runner.debug.dylib            	       0x1045fffa4 __debug_main_executable_dylib_entry_point + 28
28  dyld_sim                      	       0x102d403d4 start_sim + 20
29  dyld                          	       0x102ebdd7c start + 6652

Thread 1:

Thread 2:

Thread 3:

Thread 4:

Thread 5:


Thread 0 crashed with ARM Thread State (64-bit):
    x0: 0x0000000106f91211   x1: 0x0000000008000100   x2: 0x0000000000000001   x3: 0x0000000000000000
    x4: 0x00000000000000af   x5: 0x0000000000000092   x6: 0x0000000000000780   x7: 0x0000000000000000
    x8: 0x000000022eeb0000   x9: 0x572bc06d2863004a  x10: 0x0000000000000008  x11: 0x000000000000007f
   x12: 0x0000000000000033  x13: 0x0000000106e84320  x14: 0x010000022e178f51  x15: 0x000000022e178f50
   x16: 0x00000001d17c24d8  x17: 0x00000001c01b2be0  x18: 0x0000000000000000  x19: 0x0000000106f91200
   x20: 0x0000000106fb8af0  x21: 0x000000016d1882c8  x22: 0x0000000106dd8500  x23: 0x00000001060d97d0
   x24: 0x0000000106e448c0  x25: 0x000000022e3df000  x26: 0x0000000106dc4780  x27: 0x0000000000000001
   x28: 0x0000000106ef8d40   fp: 0x000000016d1881b0   lr: 0x00000001c47c6c48
    sp: 0x000000016d188170   pc: 0x00000001c47c6c48 cpsr: 0x60000000
   far: 0x0000000000000000  esr: 0xf2000000 (Breakpoint) brk 0

Binary Images:
       0x102c74000 -        0x102c77fff nl.dnvgroep.veiligr (1.0.0) <80b8ca74-96b9-3923-8601-510f78474ece> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Runner
       0x102d30000 -        0x102d8bfff dyld_sim (*) <d753cba8-f4ed-3813-b91c-c6f04918fcf4> /Volumes/VOLUME/*/dyld_sim
       0x1045fc000 -        0x105123fff Runner.debug.dylib (*) <e602a2a3-c1ad-3400-bd10-a0f568f973d9> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Runner.debug.dylib
       0x102dfc000 -        0x102e23fff org.cocoapods.AppAuth (2.1.0) <2680d493-4e13-3ec4-9b8d-0ec4ce317bce> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/AppAuth.framework/AppAuth
       0x102ff8000 -        0x103027fff org.cocoapods.AppCheckCore (11.3.2) <63f81c2d-e58b-3b71-bc86-e49cb7031dce> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/AppCheckCore.framework/AppCheckCore
       0x1031ec000 -        0x103287fff org.cocoapods.DKImagePickerController (4.3.9) <48798455-2ce9-372e-a140-e02119af6934> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/DKImagePickerController.framework/DKImagePickerController
       0x10336c000 -        0x1033f3fff org.cocoapods.DKPhotoGallery (0.0.19) <9f1eb7c6-a4f7-3af8-9614-cbfd9b02d720> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/DKPhotoGallery.framework/DKPhotoGallery
       0x102cbc000 -        0x102ccffff org.cocoapods.FBLPromises (2.4.1) <663dbae6-0b9e-3401-a7fc-a699c3b70281> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FBLPromises.framework/FBLPromises
       0x102c9c000 -        0x102c9ffff org.cocoapods.FirebaseAppCheckInterop (12.12.0) <12a6c8bc-f6d1-3bda-89b9-1304720630a6> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseAppCheckInterop.framework/FirebaseAppCheckInterop
       0x103870000 -        0x1039fffff org.cocoapods.FirebaseAuth (12.12.0) <765ee2a8-2c27-373d-99ed-6dc31db844d2> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseAuth.framework/FirebaseAuth
       0x102cac000 -        0x102caffff org.cocoapods.FirebaseAuthInterop (12.12.0) <afe23e3c-0049-3bb3-ae38-1d5c9074ca62> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseAuthInterop.framework/FirebaseAuthInterop
       0x102e50000 -        0x102e63fff org.cocoapods.FirebaseCore (12.12.1) <07d2db59-fcfd-3ec8-bab6-53210fe151a5> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseCore.framework/FirebaseCore
       0x102cec000 -        0x102ceffff org.cocoapods.FirebaseCoreExtension (12.12.0) <c134d7f4-a79a-3475-8517-c3129faf650a> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseCoreExtension.framework/FirebaseCoreExtension
       0x1030e8000 -        0x103113fff org.cocoapods.FirebaseCoreInternal (12.12.0) <2ed02c17-2278-3f06-9f20-9f08c4d9c4ff> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseCoreInternal.framework/FirebaseCoreInternal
       0x103160000 -        0x10317bfff org.cocoapods.FirebaseInstallations (12.12.0) <38de8e9c-b334-3ae1-9508-781d5aa73184> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseInstallations.framework/FirebaseInstallations
       0x103538000 -        0x10357bfff org.cocoapods.FirebaseMessaging (12.12.0) <9a48605c-346e-3534-845d-fe22859e70ba> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/FirebaseMessaging.framework/FirebaseMessaging
       0x1034ac000 -        0x1034cffff org.cocoapods.GTMAppAuth (5.0.0) <f5243d44-8b8e-326b-afca-7734d5cd0e86> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/GTMAppAuth.framework/GTMAppAuth
       0x103658000 -        0x1036abfff org.cocoapods.GTMSessionFetcher (3.5.0) <22355e67-fc3a-348b-8c8c-f13e7606fa6e> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/GTMSessionFetcher.framework/GTMSessionFetcher
       0x1035c0000 -        0x1035effff org.cocoapods.GoogleDataTransport (10.1.1) <59f54f50-e075-3592-aaa2-717398399840> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/GoogleDataTransport.framework/GoogleDataTransport
       0x1036ec000 -        0x103713fff org.cocoapods.GoogleSignIn (9.2.0) <0156b911-f2ca-35da-9783-0e3f8a7a08ac> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/GoogleSignIn.framework/GoogleSignIn
       0x1031a0000 -        0x1031c3fff org.cocoapods.GoogleUtilities (8.1.5) <f1d237ef-555e-3e78-96cf-7bab30e8a730> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/GoogleUtilities.framework/GoogleUtilities
       0x1030a8000 -        0x1030bffff org.cocoapods.Promises (2.4.1) <3aa57d15-9963-3f5c-9948-c8f442ae0097> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/Promises.framework/Promises
       0x102cfc000 -        0x102cfffff org.cocoapods.RecaptchaInterop (101.0.0) <5fee6fa8-8219-39de-b25d-ac8c55a40eaa> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/RecaptchaInterop.framework/RecaptchaInterop
       0x103c38000 -        0x103cb7fff org.cocoapods.SDWebImage (5.21.7) <56154d2b-ba2c-3993-9cbc-f00b22652347> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/SDWebImage.framework/SDWebImage
       0x103788000 -        0x10379ffff org.cocoapods.SwiftyGif (5.4.5) <c419307a-be6c-3328-bdf8-d0576d0ff0c9> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/SwiftyGif.framework/SwiftyGif
       0x102d0c000 -        0x102d17fff org.cocoapods.app-links (6.4.1) <7fc03b02-f210-34ce-84c7-419e8814d112> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/app_links.framework/app_links
       0x103504000 -        0x103513fff org.cocoapods.file-picker (0.0.1) <a426b0ef-e159-3410-bf24-7514250b5e04> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/file_picker.framework/file_picker
       0x1037c8000 -        0x1037dffff org.cocoapods.flutter-secure-storage-darwin (10.0.0) <884142e8-85fd-33eb-962a-517102661265> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/flutter_secure_storage_darwin.framework/flutter_secure_storage_darwin
       0x102c88000 -        0x102c8ffff org.cocoapods.geocoding-ios (1.0.5) <1620093c-99ac-39fe-81f0-0e9c33821146> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/geocoding_ios.framework/geocoding_ios
       0x103624000 -        0x10362ffff org.cocoapods.geolocator-apple (1.2.0) <929882fa-e147-3194-b1cf-144d6edd8a19> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/geolocator_apple.framework/geolocator_apple
       0x103744000 -        0x103757fff org.cocoapods.image-picker-ios (0.0.1) <28d8acfd-1355-34ff-8b3d-ffbca3cac4d4> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/image_picker_ios.framework/image_picker_ios
       0x10308c000 -        0x103093fff org.cocoapods.in-app-review (2.0.0) <14f4da99-5a3f-3e95-9fc4-1cda11bf3b18> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/in_app_review.framework/in_app_review
       0x103d34000 -        0x103d4ffff org.cocoapods.local-auth-darwin (0.0.1) <b942a705-c603-3ea3-ae18-2234f562aefa> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/local_auth_darwin.framework/local_auth_darwin
       0x103644000 -        0x10364bfff org.cocoapods.nanopb (3.30910.0) <7d73c156-4914-3379-b253-983de4a8d030> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/nanopb.framework/nanopb
       0x103528000 -        0x10352bfff org.cocoapods.package-info-plus (0.4.5) <5c2c2ad4-f907-346b-a548-ea6fec481637> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/package_info_plus.framework/package_info_plus
       0x103830000 -        0x10383bfff org.cocoapods.path-provider-foundation (0.0.1) <99997141-ada1-3390-bb18-8e00383c515f> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/path_provider_foundation.framework/path_provider_foundation
       0x103de8000 -        0x103e13fff org.cocoapods.pdfx (1.0.0) <813889b2-9f17-34fc-a2b2-f54b233314bc> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/pdfx.framework/pdfx
       0x103e4c000 -        0x103e63fff org.cocoapods.shared-preferences-foundation (0.0.1) <f5f69504-79be-3885-a7ff-ee1dc4e4e61b> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/shared_preferences_foundation.framework/shared_preferences_foundation
       0x103e84000 -        0x103ea3fff org.cocoapods.sqflite-darwin (0.0.4) <73554f19-1c9e-35e2-a4a2-fe9102bd1984> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/sqflite_darwin.framework/sqflite_darwin
       0x103ec8000 -        0x103edbfff org.cocoapods.url-launcher-ios (0.0.1) <72257cc0-1c25-36a5-bc44-e3a80209d4eb> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/url_launcher_ios.framework/url_launcher_ios
       0x1040b0000 -        0x10415bfff org.cocoapods.webview-flutter-wkwebview (0.0.1) <633aa885-2bb0-36cb-bb91-19c0a55a6b22> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/webview_flutter_wkwebview.framework/webview_flutter_wkwebview
       0x108650000 -        0x10a423fff io.flutter.flutter (1.0) <4c4c4450-5555-3144-a14e-a7ee5aa71c1e> /Users/USER/Library/Developer/CoreSimulator/Devices/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E/data/Containers/Bundle/Application/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3/Runner.app/Frameworks/Flutter.framework/Flutter
       0x10306c000 -        0x10306ffff libswiftUIKit.dylib (*) <434237ad-1cc9-319d-bd0b-661bffdfe297> /Volumes/VOLUME/*/libswiftUIKit.dylib
       0x103d84000 -        0x103d8ffff libsystem_platform.dylib (*) <38c97926-a4a7-3c0e-9086-20774f32b98b> /usr/lib/system/libsystem_platform.dylib
       0x103f00000 -        0x103f3ffff libsystem_kernel.dylib (*) <ee6c35a4-06c3-3bb2-b1d6-00f39b96ab4d> /usr/lib/system/libsystem_kernel.dylib
       0x10401c000 -        0x10402bfff libsystem_pthread.dylib (*) <8728d77b-94c9-38e9-a54b-1d4a92967cd8> /usr/lib/system/libsystem_pthread.dylib
       0x103078000 -        0x10307bfff libswiftFileProvider.dylib (*) <5c111795-c719-354f-8509-369be19101d0> /Volumes/VOLUME/*/libswiftFileProvider.dylib
       0x103854000 -        0x103857fff libswiftDataDetection.dylib (*) <4d25459d-cacc-361a-9e4f-cc4c79a2e328> /Volumes/VOLUME/*/libswiftDataDetection.dylib
       0x103dd0000 -        0x103ddbfff libobjc-trampolines.dylib (*) <bf507851-e630-36f9-a1c5-20afd2135a25> /Volumes/VOLUME/*/libobjc-trampolines.dylib
       0x102e8c000 -        0x102f4bfff dyld (*) <d8104ed6-185e-3a2f-ad71-b91eddbe2598> /usr/lib/dyld
       0x1c3af7000 -        0x1c5e8714b UIKitCore (*) <dcd2fe69-e811-31f4-a724-f7f1a047154c> /Volumes/VOLUME/*/UIKitCore.framework/UIKitCore
       0x1e6724000 -        0x1e6768c77 libdispatch.dylib (*) <d159819f-c0e6-3f2d-831b-596a68ac54c0> /Volumes/VOLUME/*/libdispatch.dylib
       0x1e2a30000 -        0x1e2ae18b7 FrontBoardServices (*) <62a4fa66-c3e3-337f-8788-dcc2c3f1cfb0> /Volumes/VOLUME/*/FrontBoardServices.framework/FrontBoardServices
       0x1d1817000 -        0x1d18b246f BoardServices (*) <857fd6b7-ffac-38c7-af26-b23564da6bf1> /Volumes/VOLUME/*/BoardServices.framework/BoardServices
       0x1c014b000 -        0x1c04b936f CoreFoundation (*) <50d73769-a0a5-3256-8477-18b4323b5d09> /Volumes/VOLUME/*/CoreFoundation.framework/CoreFoundation
       0x21d3bf000 -        0x21d3c6cfb GraphicsServices (*) <c24d8ed4-89bc-338b-8adf-798899dd47f0> /Volumes/VOLUME/*/GraphicsServices.framework/GraphicsServices
               0x0 - 0xffffffffffffffff ??? (*) <00000000-0000-0000-0000-000000000000> ???
       0x1d174d000 -        0x1d1816ecb BaseBoard (*) <184af5d2-a99a-32fa-ad43-793215d92717> /Volumes/VOLUME/*/BaseBoard.framework/BaseBoard

External Modification Summary:
  Calls made by other processes targeting this process:
    task_for_pid: 0
    thread_create: 0
    thread_set_state: 0
  Calls made by this process:
    task_for_pid: 0
    thread_create: 0
    thread_set_state: 0
  Calls made by all processes on this machine:
    task_for_pid: 0
    thread_create: 0
    thread_set_state: 0

VM Region Summary:
ReadOnly portion of Libraries: Total=2.5G resident=0K(0%) swapped_out_or_unallocated=2.5G(100%)
Writable regions: Total=30.4M written=1618K(5%) resident=1618K(5%) swapped_out=0K(0%) unallocated=28.9M(95%)

                                VIRTUAL   REGION 
REGION TYPE                        SIZE    COUNT (non-coalesced) 
===========                     =======  ======= 
Activity Tracing                   256K        1 
Dyld Private Memory               53.5G       16 
Foundation                          16K        1 
Guard                            385.0G        1 
Malloc                            17.4M       10 
Malloc Guard Page                 3664K        4 
OS Alloc Once                       32K        1 
Stack                             10.6M        6 
Stack Guard                       56.1M        6 
Untagged                            32K        1 
__AUTH_CONST                        32K        1 
__DATA                            81.1M     1204 
__DATA_CONST                     156.3M     1209 
__DATA_DIRTY                       139K       14 
__FONT_DATA                        2352        1 
__LINKEDIT                         1.0G       51 
__TEXT                             1.5G     1243 
__TPRO_CONST                       184K        5 
mapped file                       34.5M        2 
page table in kernel              1618K        1 
shared memory                       16K        1 
===========                     =======  ======= 
TOTAL                            441.4G     3779 


-----------
Full Report
-----------

{"app_name":"Runner","timestamp":"2026-11-28 10:57:40.00 +0600","app_version":"1.0.0","slice_uuid":"80b8ca74-96b9-3923-8601-510f78474ece","build_version":"11","platform":7,"bundleID":"nl.dnvgroep.veiligr","share_with_app_devs":1,"is_first_party":0,"bug_type":"309","os_version":"macOS 27.2.1 (26B131)","roots_installed":0,"name":"Runner","incident_id":"3FC805A5-1D22-4DBA-98F0-94C46CFDE6AD"}
{
  "uptime" : 180000,
  "procRole" : "Foreground",
  "version" : 2,
  "userID" : 502,
  "deployVersion" : 210,
  "modelCode" : "Mac16,10",
  "coalitionID" : 5615,
  "osVersion" : {
    "train" : "macOS 27.2.1",
    "build" : "26B131",
    "releaseType" : "User"
  },
  "captureTime" : "2026-11-28 10:57:37.8642 +0600",
  "codeSigningMonitor" : 2,
  "incident" : "3FC805A5-1D22-4DBA-98F0-94C46CFDE6AD",
  "pid" : 59342,
  "translated" : false,
  "cpuType" : "ARM-64",
  "procLaunch" : "2026-11-28 10:57:34.3576 +0600",
  "procStartAbsTime" : 4384430908404,
  "procExitAbsTime" : 4384513766950,
  "procName" : "Runner",
  "procPath" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Runner",
  "bundleInfo" : {"CFBundleShortVersionString":"1.0.0","CFBundleVersion":"11","CFBundleIdentifier":"nl.dnvgroep.veiligr"},
  "storeInfo" : {"deviceIdentifierForVendor":"536B96B1-DCE5-5D2E-BE7C-B32954ACE376","thirdParty":true},
  "parentProc" : "launchd_sim",
  "parentPid" : 32148,
  "coalitionName" : "com.apple.CoreSimulator.SimDevice.C35F44BA-1D8E-43E7-BEE1-3F4114D3030E",
  "crashReporterKey" : "18193890-5C3D-549E-2955-E36B973D0A76",
  "chargingStatus" : {"externalSourceConnected":true},
  "developerMode" : 1,
  "responsiblePid" : 1757,
  "responsibleProc" : "SimulatorTrampoline",
  "codeSigningID" : "nl.dnvgroep.veiligr",
  "codeSigningTeamID" : "",
  "codeSigningFlags" : 570425857,
  "codeSigningValidationCategory" : 10,
  "codeSigningTrustLevel" : 4294967295,
  "codeSigningAuxiliaryInfo" : 0,
  "instructionByteStream" : {"beforePC":"Yyg\/keQDAJECAoBSxQSAUjZBS5T8Q0uU4AMTqiRES5SoaEOUFkFLlA==","atPC":"AAAg1CAAINTI4DSwCFFB+R8FALGBAABUyOA0sABNQfkcREsU\/Xu\/qQ=="},
  "bootSessionUUID" : "40C4D01B-C03B-4E8C-A9FC-505DF576832C",
  "sleepWakeUUID" : "27277947-28EC-4B91-9114-DF992EF1A2D7",
  "sip" : "enabled",
  "exception" : {"codes":"0x0000000000000001, 0x00000001c47c6c48","rawCodes":[1,7591455816],"type":"EXC_BREAKPOINT","signal":"SIGTRAP"},
  "termination" : {"flags":0,"code":5,"namespace":"SIGNAL","indicator":"Trace\/BPT trap: 5","byProc":"exc handler","byPid":59342},
  "os_fault" : {"process":"Runner"},
  "ktriageinfo" : "VM - (arg = 0x3) mach_vm_allocate_kernel failed within call to vm_map_enter\n",
  "extMods" : {"caller":{"thread_create":0,"thread_set_state":0,"task_for_pid":0},"system":{"thread_create":0,"thread_set_state":0,"task_for_pid":0},"targeted":{"thread_create":0,"thread_set_state":0,"task_for_pid":0},"warnings":0},
  "faultingThread" : 0,
  "threads" : [{"triggered":true,"id":5280403,"threadState":{"x":[{"value":4411953681},{"value":134217984},{"value":1},{"value":0},{"value":175},{"value":146},{"value":1920},{"value":0},{"value":9377087488,"symbolLocation":8,"symbol":"_OBJC_PROTOCOL_$_NSMutableCopying"},{"value":6281325680359833674},{"value":8},{"value":127},{"value":51},{"value":4410852128},{"value":72057603401158481,"symbolLocation":72057594037927937,"symbol":"OBJC_CLASS_$___NSCFString"},{"value":9363230544,"symbolLocation":0,"symbol":"OBJC_CLASS_$___NSCFString"},{"value":7809541336,"symbolLocation":0,"symbol":"_bs_set_crash_log_message"},{"value":7517973472,"symbolLocation":0,"symbol":"-[__NSCFString UTF8String]"},{"value":0},{"value":4411953664},{"value":4412115696},{"value":6125290184},{"value":4410148096},{"value":4396521424},{"value":4410591424},{"value":9365745664,"symbolLocation":152,"symbol":"_MergedGlobals"},{"value":4410066816},{"value":1},{"value":4411329856}],"flavor":"ARM_THREAD_STATE64","lr":{"value":7591455816},"cpsr":{"value":1610612736},"fp":{"value":6125289904},"sp":{"value":6125289840},"esr":{"value":4060086272,"description":"(Breakpoint) brk 0"},"pc":{"value":7591455816,"matchesCrashFrame":1},"far":{"value":0}},"queue":"com.apple.main-thread","frames":[{"imageOffset":13433928,"symbol":"___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke","symbolLocation":712,"imageIndex":50},{"imageOffset":114616,"symbol":"_dispatch_client_callout","symbolLocation":12,"imageIndex":51},{"imageOffset":16288,"symbol":"_dispatch_once_callout","symbolLocation":28,"imageIndex":51},{"imageOffset":13572460,"symbol":"-[UIApplication workspace:didCreateScene:withTransitionContext:completion:]","symbolLocation":320,"imageIndex":50},{"imageOffset":7445352,"symbol":"-[UIApplicationSceneClientAgent scene:didInitializeWithEvent:completion:]","symbolLocation":260,"imageIndex":50},{"imageOffset":74268,"symbol":"__95-[FBSScene _callOutQueue_didCreateWithTransitionContext:alternativeCreationCallout:completion:]_block_invoke","symbolLocation":304,"imageIndex":52},{"imageOffset":75548,"symbol":"-[FBSScene _callOutQueue_maybeCoalesceClientSettingsUpdates:]","symbolLocation":116,"imageIndex":52},{"imageOffset":73868,"symbol":"-[FBSScene _callOutQueue_didCreateWithTransitionContext:alternativeCreationCallout:completion:]","symbolLocation":392,"imageIndex":52},{"imageOffset":485788,"symbol":"__93-[FBSWorkspaceScenesClient _callOutQueue_sendDidCreateForScene:transitionContext:completion:]_block_invoke.282","symbolLocation":216,"imageIndex":52},{"imageOffset":127812,"symbol":"-[FBSWorkspace _calloutQueue_executeCalloutFromSource:withBlock:]","symbolLocation":160,"imageIndex":52},{"imageOffset":234992,"symbol":"-[FBSWorkspaceScenesClient _callOutQueue_sendDidCreateForScene:transitionContext:completion:]","symbolLocation":392,"imageIndex":52},{"imageOffset":240696,"symbol":"__92-[FBSWorkspaceScenesClient createSceneWithIdentity:parameters:transitionContext:completion:]_block_invoke_2","symbolLocation":204,"imageIndex":52},{"imageOffset":127812,"symbol":"-[FBSWorkspace _calloutQueue_executeCalloutFromSource:withBlock:]","symbolLocation":160,"imageIndex":52},{"imageOffset":114616,"symbol":"_dispatch_client_callout","symbolLocation":12,"imageIndex":51},{"imageOffset":26124,"symbol":"_dispatch_block_invoke_direct","symbolLocation":376,"imageIndex":51},{"imageOffset":170704,"symbol":"__BSSERVICEMAINRUNLOOPQUEUE_IS_CALLING_OUT_TO_A_BLOCK__","symbolLocation":44,"imageIndex":53},{"imageOffset":166772,"symbol":"BSServiceMainRunLoopSourceHandler","symbolLocation":180,"imageIndex":53},{"imageOffset":633920,"symbol":"__CFRUNLOOP_IS_CALLING_OUT_TO_A_SOURCE0_PERFORM_FUNCTION__","symbolLocation":24,"imageIndex":54},{"imageOffset":633736,"symbol":"__CFRunLoopDoSource0","symbolLocation":168,"imageIndex":54},{"imageOffset":631576,"symbol":"__CFRunLoopDoSources0","symbolLocation":220,"imageIndex":54},{"imageOffset":628000,"symbol":"__CFRunLoopRun","symbolLocation":760,"imageIndex":54},{"imageOffset":607444,"symbol":"_CFRunLoopRunSpecificWithOptions","symbolLocation":496,"imageIndex":54},{"imageOffset":10668,"symbol":"GSEventRunModal","symbolLocation":116,"imageIndex":55},{"imageOffset":26510548,"symbol":"UIApplicationMain","symbolLocation":124,"imageIndex":50},{"imageOffset":25105184,"imageIndex":50},{"imageOffset":16168,"sourceFile":"\/<compiler-generated>","symbol":"static UIApplicationDelegate.main()","symbolLocation":128,"imageIndex":2},{"imageOffset":16024,"sourceFile":"\/<compiler-generated>","symbol":"static AppDelegate.$main()","symbolLocation":44,"imageIndex":2},{"imageOffset":16292,"sourceFile":"\/<compiler-generated>","symbol":"__debug_main_executable_dylib_entry_point","symbolLocation":28,"imageIndex":2},{"imageOffset":66516,"symbol":"start_sim","symbolLocation":20,"imageIndex":1},{"imageOffset":204156,"symbol":"start","symbolLocation":6652,"imageIndex":49}]},{"id":5280529,"frames":[],"threadState":{"x":[{"value":6125858816},{"value":7171},{"value":6125322240},{"value":0},{"value":409604},{"value":18446744073709551615},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0}],"flavor":"ARM_THREAD_STATE64","lr":{"value":0},"cpsr":{"value":0},"fp":{"value":0},"sp":{"value":6125858816},"esr":{"value":1442840704,"description":"(Syscall)"},"pc":{"value":4362197592},"far":{"value":0}}},{"id":5280530,"frames":[],"threadState":{"x":[{"value":6126432256},{"value":6915},{"value":6125895680},{"value":0},{"value":409604},{"value":18446744073709551615},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0}],"flavor":"ARM_THREAD_STATE64","lr":{"value":0},"cpsr":{"value":0},"fp":{"value":0},"sp":{"value":6126432256},"esr":{"value":1442840704,"description":"(Syscall)"},"pc":{"value":4362197592},"far":{"value":0}}},{"id":5280531,"frames":[],"threadState":{"x":[{"value":6127005696},{"value":9219},{"value":6126469120},{"value":0},{"value":409604},{"value":18446744073709551615},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0}],"flavor":"ARM_THREAD_STATE64","lr":{"value":0},"cpsr":{"value":0},"fp":{"value":0},"sp":{"value":6127005696},"esr":{"value":1442840704,"description":"(Syscall)"},"pc":{"value":4362197592},"far":{"value":0}}},{"id":5280532,"frames":[],"threadState":{"x":[{"value":6127579136},{"value":4355},{"value":6127042560},{"value":0},{"value":409604},{"value":18446744073709551615},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0}],"flavor":"ARM_THREAD_STATE64","lr":{"value":0},"cpsr":{"value":0},"fp":{"value":0},"sp":{"value":6127579136},"esr":{"value":1442840704,"description":"(Syscall)"},"pc":{"value":4362197592},"far":{"value":0}}},{"id":5280540,"frames":[],"threadState":{"x":[{"value":6128152576},{"value":13827},{"value":6127616000},{"value":0},{"value":409604},{"value":18446744073709551615},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0},{"value":0}],"flavor":"ARM_THREAD_STATE64","lr":{"value":0},"cpsr":{"value":0},"fp":{"value":0},"sp":{"value":6128152576},"esr":{"value":1442840704,"description":"(Syscall)"},"pc":{"value":4362197592},"far":{"value":0}}}],
  "usedImages" : [
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4341579776,
    "CFBundleShortVersionString" : "1.0.0",
    "CFBundleIdentifier" : "nl.dnvgroep.veiligr",
    "size" : 16384,
    "uuid" : "80b8ca74-96b9-3923-8601-510f78474ece",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Runner",
    "name" : "Runner",
    "CFBundleVersion" : "11"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4342349824,
    "size" : 376832,
    "uuid" : "d753cba8-f4ed-3813-b91c-c6f04918fcf4",
    "path" : "\/Volumes\/VOLUME\/*\/dyld_sim",
    "name" : "dyld_sim"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4368351232,
    "size" : 11698176,
    "uuid" : "e602a2a3-c1ad-3400-bd10-a0f568f973d9",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Runner.debug.dylib",
    "name" : "Runner.debug.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4343185408,
    "CFBundleShortVersionString" : "2.1.0",
    "CFBundleIdentifier" : "org.cocoapods.AppAuth",
    "size" : 163840,
    "uuid" : "2680d493-4e13-3ec4-9b8d-0ec4ce317bce",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/AppAuth.framework\/AppAuth",
    "name" : "AppAuth",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4345266176,
    "CFBundleShortVersionString" : "11.3.2",
    "CFBundleIdentifier" : "org.cocoapods.AppCheckCore",
    "size" : 196608,
    "uuid" : "63f81c2d-e58b-3b71-bc86-e49cb7031dce",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/AppCheckCore.framework\/AppCheckCore",
    "name" : "AppCheckCore",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4347314176,
    "CFBundleShortVersionString" : "4.3.9",
    "CFBundleIdentifier" : "org.cocoapods.DKImagePickerController",
    "size" : 638976,
    "uuid" : "48798455-2ce9-372e-a140-e02119af6934",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/DKImagePickerController.framework\/DKImagePickerController",
    "name" : "DKImagePickerController",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4348887040,
    "CFBundleShortVersionString" : "0.0.19",
    "CFBundleIdentifier" : "org.cocoapods.DKPhotoGallery",
    "size" : 557056,
    "uuid" : "9f1eb7c6-a4f7-3af8-9614-cbfd9b02d720",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/DKPhotoGallery.framework\/DKPhotoGallery",
    "name" : "DKPhotoGallery",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4341874688,
    "CFBundleShortVersionString" : "2.4.1",
    "CFBundleIdentifier" : "org.cocoapods.FBLPromises",
    "size" : 81920,
    "uuid" : "663dbae6-0b9e-3401-a7fc-a699c3b70281",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FBLPromises.framework\/FBLPromises",
    "name" : "FBLPromises",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4341743616,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseAppCheckInterop",
    "size" : 16384,
    "uuid" : "12a6c8bc-f6d1-3bda-89b9-1304720630a6",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseAppCheckInterop.framework\/FirebaseAppCheckInterop",
    "name" : "FirebaseAppCheckInterop",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4354146304,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseAuth",
    "size" : 1638400,
    "uuid" : "765ee2a8-2c27-373d-99ed-6dc31db844d2",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseAuth.framework\/FirebaseAuth",
    "name" : "FirebaseAuth",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4341809152,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseAuthInterop",
    "size" : 16384,
    "uuid" : "afe23e3c-0049-3bb3-ae38-1d5c9074ca62",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseAuthInterop.framework\/FirebaseAuthInterop",
    "name" : "FirebaseAuthInterop",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4343529472,
    "CFBundleShortVersionString" : "12.12.1",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseCore",
    "size" : 81920,
    "uuid" : "07d2db59-fcfd-3ec8-bab6-53210fe151a5",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseCore.framework\/FirebaseCore",
    "name" : "FirebaseCore",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4342071296,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseCoreExtension",
    "size" : 16384,
    "uuid" : "c134d7f4-a79a-3475-8517-c3129faf650a",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseCoreExtension.framework\/FirebaseCoreExtension",
    "name" : "FirebaseCoreExtension",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4346249216,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseCoreInternal",
    "size" : 180224,
    "uuid" : "2ed02c17-2278-3f06-9f20-9f08c4d9c4ff",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseCoreInternal.framework\/FirebaseCoreInternal",
    "name" : "FirebaseCoreInternal",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4346740736,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseInstallations",
    "size" : 114688,
    "uuid" : "38de8e9c-b334-3ae1-9508-781d5aa73184",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseInstallations.framework\/FirebaseInstallations",
    "name" : "FirebaseInstallations",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4350771200,
    "CFBundleShortVersionString" : "12.12.0",
    "CFBundleIdentifier" : "org.cocoapods.FirebaseMessaging",
    "size" : 278528,
    "uuid" : "9a48605c-346e-3534-845d-fe22859e70ba",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/FirebaseMessaging.framework\/FirebaseMessaging",
    "name" : "FirebaseMessaging",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4350197760,
    "CFBundleShortVersionString" : "5.0.0",
    "CFBundleIdentifier" : "org.cocoapods.GTMAppAuth",
    "size" : 147456,
    "uuid" : "f5243d44-8b8e-326b-afca-7734d5cd0e86",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/GTMAppAuth.framework\/GTMAppAuth",
    "name" : "GTMAppAuth",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4351950848,
    "CFBundleShortVersionString" : "3.5.0",
    "CFBundleIdentifier" : "org.cocoapods.GTMSessionFetcher",
    "size" : 344064,
    "uuid" : "22355e67-fc3a-348b-8c8c-f13e7606fa6e",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/GTMSessionFetcher.framework\/GTMSessionFetcher",
    "name" : "GTMSessionFetcher",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4351328256,
    "CFBundleShortVersionString" : "10.1.1",
    "CFBundleIdentifier" : "org.cocoapods.GoogleDataTransport",
    "size" : 196608,
    "uuid" : "59f54f50-e075-3592-aaa2-717398399840",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/GoogleDataTransport.framework\/GoogleDataTransport",
    "name" : "GoogleDataTransport",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4352557056,
    "CFBundleShortVersionString" : "9.2.0",
    "CFBundleIdentifier" : "org.cocoapods.GoogleSignIn",
    "size" : 163840,
    "uuid" : "0156b911-f2ca-35da-9783-0e3f8a7a08ac",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/GoogleSignIn.framework\/GoogleSignIn",
    "name" : "GoogleSignIn",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4347002880,
    "CFBundleShortVersionString" : "8.1.5",
    "CFBundleIdentifier" : "org.cocoapods.GoogleUtilities",
    "size" : 147456,
    "uuid" : "f1d237ef-555e-3e78-96cf-7bab30e8a730",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/GoogleUtilities.framework\/GoogleUtilities",
    "name" : "GoogleUtilities",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4345987072,
    "CFBundleShortVersionString" : "2.4.1",
    "CFBundleIdentifier" : "org.cocoapods.Promises",
    "size" : 98304,
    "uuid" : "3aa57d15-9963-3f5c-9948-c8f442ae0097",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/Promises.framework\/Promises",
    "name" : "Promises",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4342136832,
    "CFBundleShortVersionString" : "101.0.0",
    "CFBundleIdentifier" : "org.cocoapods.RecaptchaInterop",
    "size" : 16384,
    "uuid" : "5fee6fa8-8219-39de-b25d-ac8c55a40eaa",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/RecaptchaInterop.framework\/RecaptchaInterop",
    "name" : "RecaptchaInterop",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4358111232,
    "CFBundleShortVersionString" : "5.21.7",
    "CFBundleIdentifier" : "org.cocoapods.SDWebImage",
    "size" : 524288,
    "uuid" : "56154d2b-ba2c-3993-9cbc-f00b22652347",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/SDWebImage.framework\/SDWebImage",
    "name" : "SDWebImage",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4353196032,
    "CFBundleShortVersionString" : "5.4.5",
    "CFBundleIdentifier" : "org.cocoapods.SwiftyGif",
    "size" : 98304,
    "uuid" : "c419307a-be6c-3328-bdf8-d0576d0ff0c9",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/SwiftyGif.framework\/SwiftyGif",
    "name" : "SwiftyGif",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4342202368,
    "CFBundleShortVersionString" : "6.4.1",
    "CFBundleIdentifier" : "org.cocoapods.app-links",
    "size" : 49152,
    "uuid" : "7fc03b02-f210-34ce-84c7-419e8814d112",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/app_links.framework\/app_links",
    "name" : "app_links",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4350558208,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.file-picker",
    "size" : 65536,
    "uuid" : "a426b0ef-e159-3410-bf24-7514250b5e04",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/file_picker.framework\/file_picker",
    "name" : "file_picker",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4353458176,
    "CFBundleShortVersionString" : "10.0.0",
    "CFBundleIdentifier" : "org.cocoapods.flutter-secure-storage-darwin",
    "size" : 98304,
    "uuid" : "884142e8-85fd-33eb-962a-517102661265",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/flutter_secure_storage_darwin.framework\/flutter_secure_storage_darwin",
    "name" : "flutter_secure_storage_darwin",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4341661696,
    "CFBundleShortVersionString" : "1.0.5",
    "CFBundleIdentifier" : "org.cocoapods.geocoding-ios",
    "size" : 32768,
    "uuid" : "1620093c-99ac-39fe-81f0-0e9c33821146",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/geocoding_ios.framework\/geocoding_ios",
    "name" : "geocoding_ios",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4351737856,
    "CFBundleShortVersionString" : "1.2.0",
    "CFBundleIdentifier" : "org.cocoapods.geolocator-apple",
    "size" : 49152,
    "uuid" : "929882fa-e147-3194-b1cf-144d6edd8a19",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/geolocator_apple.framework\/geolocator_apple",
    "name" : "geolocator_apple",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4352917504,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.image-picker-ios",
    "size" : 81920,
    "uuid" : "28d8acfd-1355-34ff-8b3d-ffbca3cac4d4",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/image_picker_ios.framework\/image_picker_ios",
    "name" : "image_picker_ios",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4345872384,
    "CFBundleShortVersionString" : "2.0.0",
    "CFBundleIdentifier" : "org.cocoapods.in-app-review",
    "size" : 32768,
    "uuid" : "14f4da99-5a3f-3e95-9fc4-1cda11bf3b18",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/in_app_review.framework\/in_app_review",
    "name" : "in_app_review",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4359143424,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.local-auth-darwin",
    "size" : 114688,
    "uuid" : "b942a705-c603-3ea3-ae18-2234f562aefa",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/local_auth_darwin.framework\/local_auth_darwin",
    "name" : "local_auth_darwin",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4351868928,
    "CFBundleShortVersionString" : "3.30910.0",
    "CFBundleIdentifier" : "org.cocoapods.nanopb",
    "size" : 32768,
    "uuid" : "7d73c156-4914-3379-b253-983de4a8d030",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/nanopb.framework\/nanopb",
    "name" : "nanopb",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4350705664,
    "CFBundleShortVersionString" : "0.4.5",
    "CFBundleIdentifier" : "org.cocoapods.package-info-plus",
    "size" : 16384,
    "uuid" : "5c2c2ad4-f907-346b-a548-ea6fec481637",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/package_info_plus.framework\/package_info_plus",
    "name" : "package_info_plus",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4353884160,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.path-provider-foundation",
    "size" : 49152,
    "uuid" : "99997141-ada1-3390-bb18-8e00383c515f",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/path_provider_foundation.framework\/path_provider_foundation",
    "name" : "path_provider_foundation",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4359880704,
    "CFBundleShortVersionString" : "1.0.0",
    "CFBundleIdentifier" : "org.cocoapods.pdfx",
    "size" : 180224,
    "uuid" : "813889b2-9f17-34fc-a2b2-f54b233314bc",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/pdfx.framework\/pdfx",
    "name" : "pdfx",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4360290304,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.shared-preferences-foundation",
    "size" : 98304,
    "uuid" : "f5f69504-79be-3885-a7ff-ee1dc4e4e61b",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/shared_preferences_foundation.framework\/shared_preferences_foundation",
    "name" : "shared_preferences_foundation",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4360519680,
    "CFBundleShortVersionString" : "0.0.4",
    "CFBundleIdentifier" : "org.cocoapods.sqflite-darwin",
    "size" : 131072,
    "uuid" : "73554f19-1c9e-35e2-a4a2-fe9102bd1984",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/sqflite_darwin.framework\/sqflite_darwin",
    "name" : "sqflite_darwin",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4360798208,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.url-launcher-ios",
    "size" : 81920,
    "uuid" : "72257cc0-1c25-36a5-bc44-e3a80209d4eb",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/url_launcher_ios.framework\/url_launcher_ios",
    "name" : "url_launcher_ios",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4362797056,
    "CFBundleShortVersionString" : "0.0.1",
    "CFBundleIdentifier" : "org.cocoapods.webview-flutter-wkwebview",
    "size" : 704512,
    "uuid" : "633aa885-2bb0-36cb-bb91-19c0a55a6b22",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/webview_flutter_wkwebview.framework\/webview_flutter_wkwebview",
    "name" : "webview_flutter_wkwebview",
    "CFBundleVersion" : "1"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4435804160,
    "CFBundleShortVersionString" : "1.0",
    "CFBundleIdentifier" : "io.flutter.flutter",
    "size" : 31277056,
    "uuid" : "4c4c4450-5555-3144-a14e-a7ee5aa71c1e",
    "path" : "\/Users\/USER\/Library\/Developer\/CoreSimulator\/Devices\/C35F44BA-1D8E-43E7-BEE1-3F4114D3030E\/data\/Containers\/Bundle\/Application\/66C4FF06-9B48-4F6D-8A9D-A4C2A42A6AD3\/Runner.app\/Frameworks\/Flutter.framework\/Flutter",
    "name" : "Flutter",
    "CFBundleVersion" : "1.0"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4345741312,
    "size" : 16384,
    "uuid" : "434237ad-1cc9-319d-bd0b-661bffdfe297",
    "path" : "\/Volumes\/VOLUME\/*\/libswiftUIKit.dylib",
    "name" : "libswiftUIKit.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4359471104,
    "size" : 49152,
    "uuid" : "38c97926-a4a7-3c0e-9086-20774f32b98b",
    "path" : "\/usr\/lib\/system\/libsystem_platform.dylib",
    "name" : "libsystem_platform.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4361027584,
    "size" : 262144,
    "uuid" : "ee6c35a4-06c3-3bb2-b1d6-00f39b96ab4d",
    "path" : "\/usr\/lib\/system\/libsystem_kernel.dylib",
    "name" : "libsystem_kernel.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4362190848,
    "size" : 65536,
    "uuid" : "8728d77b-94c9-38e9-a54b-1d4a92967cd8",
    "path" : "\/usr\/lib\/system\/libsystem_pthread.dylib",
    "name" : "libsystem_pthread.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4345790464,
    "size" : 16384,
    "uuid" : "5c111795-c719-354f-8509-369be19101d0",
    "path" : "\/Volumes\/VOLUME\/*\/libswiftFileProvider.dylib",
    "name" : "libswiftFileProvider.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4354031616,
    "size" : 16384,
    "uuid" : "4d25459d-cacc-361a-9e4f-cc4c79a2e328",
    "path" : "\/Volumes\/VOLUME\/*\/libswiftDataDetection.dylib",
    "name" : "libswiftDataDetection.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 4359782400,
    "size" : 49152,
    "uuid" : "bf507851-e630-36f9-a1c5-20afd2135a25",
    "path" : "\/Volumes\/VOLUME\/*\/libobjc-trampolines.dylib",
    "name" : "libobjc-trampolines.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64e",
    "base" : 4343775232,
    "size" : 786432,
    "uuid" : "d8104ed6-185e-3a2f-ad71-b91eddbe2598",
    "path" : "\/usr\/lib\/dyld",
    "name" : "dyld"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 7578021888,
    "size" : 37290316,
    "uuid" : "dcd2fe69-e811-31f4-a724-f7f1a047154c",
    "path" : "\/Volumes\/VOLUME\/*\/UIKitCore.framework\/UIKitCore",
    "name" : "UIKitCore"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 8161214464,
    "size" : 281720,
    "uuid" : "d159819f-c0e6-3f2d-831b-596a68ac54c0",
    "path" : "\/Volumes\/VOLUME\/*\/libdispatch.dylib",
    "name" : "libdispatch.dylib"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 8097300480,
    "size" : 727224,
    "uuid" : "62a4fa66-c3e3-337f-8788-dcc2c3f1cfb0",
    "path" : "\/Volumes\/VOLUME\/*\/FrontBoardServices.framework\/FrontBoardServices",
    "name" : "FrontBoardServices"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 7809888256,
    "size" : 636016,
    "uuid" : "857fd6b7-ffac-38c7-af26-b23564da6bf1",
    "path" : "\/Volumes\/VOLUME\/*\/BoardServices.framework\/BoardServices",
    "name" : "BoardServices"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 7517548544,
    "size" : 3597168,
    "uuid" : "50d73769-a0a5-3256-8477-18b4323b5d09",
    "path" : "\/Volumes\/VOLUME\/*\/CoreFoundation.framework\/CoreFoundation",
    "name" : "CoreFoundation"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 9080401920,
    "size" : 31996,
    "uuid" : "c24d8ed4-89bc-338b-8adf-798899dd47f0",
    "path" : "\/Volumes\/VOLUME\/*\/GraphicsServices.framework\/GraphicsServices",
    "name" : "GraphicsServices"
  },
  {
    "size" : 0,
    "source" : "A",
    "base" : 0,
    "uuid" : "00000000-0000-0000-0000-000000000000"
  },
  {
    "source" : "P",
    "arch" : "arm64",
    "base" : 7809060864,
    "size" : 827084,
    "uuid" : "184af5d2-a99a-32fa-ad43-793215d92717",
    "path" : "\/Volumes\/VOLUME\/*\/BaseBoard.framework\/BaseBoard",
    "name" : "BaseBoard"
  }
],
  "sharedCache" : {
  "base" : 7516192768,
  "size" : 3890626560,
  "uuid" : "c54ad6fa-9ff2-3edb-9c8a-53a82682d342"
},
  "vmSummary" : "ReadOnly portion of Libraries: Total=2.5G resident=0K(0%) swapped_out_or_unallocated=2.5G(100%)\nWritable regions: Total=30.4M written=1618K(5%) resident=1618K(5%) swapped_out=0K(0%) unallocated=28.9M(95%)\n\n                                VIRTUAL   REGION \nREGION TYPE                        SIZE    COUNT (non-coalesced) \n===========                     =======  ======= \nActivity Tracing                   256K        1 \nDyld Private Memory               53.5G       16 \nFoundation                          16K        1 \nGuard                            385.0G        1 \nMalloc                            17.4M       10 \nMalloc Guard Page                 3664K        4 \nOS Alloc Once                       32K        1 \nStack                             10.6M        6 \nStack Guard                       56.1M        6 \nUntagged                            32K        1 \n__AUTH_CONST                        32K        1 \n__DATA                            81.1M     1204 \n__DATA_CONST                     156.3M     1209 \n__DATA_DIRTY                       139K       14 \n__FONT_DATA                        2352        1 \n__LINKEDIT                         1.0G       51 \n__TEXT                             1.5G     1243 \n__TPRO_CONST                       184K        5 \nmapped file                       34.5M        2 \npage table in kernel              1618K        1 \nshared memory                       16K        1 \n===========                     =======  ======= \nTOTAL                            441.4G     3779 \n",
  "legacyInfo" : {
  "threadTriggered" : {
    "queue" : "com.apple.main-thread"
  }
},
  "logWritingSignature" : "61b92f7b496b7585726db787e8e9cbd844f6a6a9",
  "bug_type" : "309",
  "roots_installed" : 0,
  "trmStatus" : 8192,
  "voucherInfos" : [{"proximateName":"SpringBoard","thread_id":5280403}],
  "trialInfo" : {
  "rollouts" : [
    {
      "rolloutId" : "695fd05d8ca5554688521e5e",
      "factorPackIds" : [
        "695fd08781fcd20ded79c1d3",
        "695fd0d28ca5554688521e5f",
        "695fd09c8774dc09015a80e9",
        "695fd0b18774dc09015a80ea"
      ],
      "deploymentId" : 3
    },
    {
      "rolloutId" : "61675b89201f677a9a4cbd65",
      "factorPackIds" : [
        "65a855f5f087695cfac03d1f"
      ],
      "deploymentId" : 240000292
    }
  ],
  "experiments" : [

  ]
}
}

Model: Mac16,10, BootROM 20457.41.3, proc 10:0:4:6 processors, 16 GB, SMC 
Graphics: Apple M4, Apple M4, Built-In
Display: BenQ GW2283, 1920 x 1080 (1080p FHD - Full High Definition), Main, MirrorOff, Online
Memory Module: LPDDR5, Micron
AirPort: spairport_wireless_card_type_wifi (0x14E4, 0x4388), wl0: Aug 26 2026 05:49:57 version 23.10.1042.0.41.51.242 FWID 01-9820ed4f
IO80211_driverkit-1587.10 "IO80211_driverkit-1587.10" Oct  3 2026 14:53:06
AirPort: 
AirPort: 
Bluetooth: Version (null), 0 services, 0 devices, 0 incoming serial ports
Network Service: Ethernet, Ethernet, en0
Thunderbolt Bus: Mac mini, Apple Inc.
Thunderbolt Bus: Mac mini, Apple Inc.
Thunderbolt Bus: Mac mini, Apple Inc.
