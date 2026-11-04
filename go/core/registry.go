package core

var UtilityRegistrar func(u *Utility)

var NewBaseFeatureFunc func() Feature

var NewRatelimitFeatureFunc func() Feature

var NewRetryFeatureFunc func() Feature

var NewTestFeatureFunc func() Feature

var NewTimeoutFeatureFunc func() Feature

var NewAudioEntityFunc func(client *OpenverseSDK, entopts map[string]any) OpenverseEntityBase

var NewImageEntityFunc func(client *OpenverseSDK, entopts map[string]any) OpenverseEntityBase

var NewOAuth2ApplicationEntityFunc func(client *OpenverseSDK, entopts map[string]any) OpenverseEntityBase

var NewOAuth2TokenEntityFunc func(client *OpenverseSDK, entopts map[string]any) OpenverseEntityBase

