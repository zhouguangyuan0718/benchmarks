package main

import "reflect"

type callbackType string

type model struct{}

//go:noinline
func (model) BeforeCreate() string { return "before-create" }

//go:noinline
func (model) UnusedHook() string { return "unused" }

//go:noinline
func (model) AnotherUnusedHook() string { return "unused-too" }

// This matches the important production shape: a package-level slice is
// ranged over and its strings are passed to MethodByName.
var callbackTypes = []callbackType{"BeforeCreate"}

func main() {
	v := reflect.ValueOf(model{})
	for _, name := range callbackTypes {
		result := v.MethodByName(string(name)).Call(nil)
		println(result[0].String())
	}
}
